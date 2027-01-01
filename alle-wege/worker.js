import { buildGraph, analyze, letzteSuche } from "./graph.js?v=20270101-1";
import { anbindungsRaster, autoMinuten } from "./bahn-auto-core.js?v=20270101-2";
let graph, raster, suche, ablauf;
function freigeben() {
  clearTimeout(ablauf);
  suche = undefined;
}
self.onmessage = ({ data }) => {
  try {
    if (data.type === "init") {
      freigeben();
      graph = buildGraph(data.data);
      raster = null;
      postMessage({ type: "ready" });
      return;
    }
    const start = performance.now();
    let result;
    if (data.type === "bahnauto") {
      // Bahnseite: Strassenzeiten zu den Haltestellen einer Fahrplanantwort.
      freigeben();
      raster ||= anbindungsRaster(graph);
      result = autoMinuten(graph, raster, data.start, data.halte, data.optionen);
    } else if (data.state.mode === "meet") {
      freigeben();
      result = analyze(graph, data.state);
    } else {
      suche ||= letzteSuche();
      result = analyze(graph, data.state, suche);
      // Nur eine Folge von Reglerbewegungen beschleunigen. Der grosse
      // Suchbaum soll nicht waehrend der ganzen Sitzung im Speicher bleiben.
      clearTimeout(ablauf);
      ablauf = setTimeout(freigeben, 10000);
    }
    postMessage({
      type: "result",
      id: data.id,
      result,
      ms: Math.round(performance.now() - start),
    });
  } catch (error) {
    freigeben();
    postMessage({ type: "error", id: data.id, message: error.message });
  }
};
