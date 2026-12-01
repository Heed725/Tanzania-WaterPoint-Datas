"use strict";

const element = id => document.getElementById(id);
const numbers = new Intl.NumberFormat("en");
const datasets = {};
const areaLayers = new Map();
const modes = document.querySelectorAll("[data-level]");
const search = element("area-search");
const list = element("area-list");
let level = "district";
let selection = null;
let map;
let boundaries;
let nationalBounds;
let pointsLayer;
let pointRequest;

const titleFor = area => area.district || area.region;
const labelFor = area => area.district ? `${area.district}, ${area.region}` : area.region;
const searchKey = text => text.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
const pointCount = points => `${numbers.format(points)} ${points === 1 ? "record" : "records"}`;

async function fetchJSON(path, signal) {
  const response = await fetch(path, { signal });
  if (!response.ok) throw new Error(`Could not load ${path} (${response.status})`);
  return response.json();
}

function shade(count) {
  if (count === 0) return "#edf1ed";
  if (count < 100) return "#badddc";
  if (count < 500) return "#65b3b6";
  return "#08738a";
}

function boundaryStyle(area) {
  const active = selection?.file === area.file;
  return {
    color: active ? "#71420c" : "#6f8f97",
    weight: active ? 2.7 : level === "region" ? 1.4 : 0.9,
    fillColor: active ? "#f8ba65" : shade(area.points),
    fillOpacity: 0.93
  };
}

function renderList() {
  const query = searchKey(search.value.trim());
  const matches = datasets[level].features
    .map(feature => feature.properties)
    .filter(area => searchKey(`${labelFor(area)} ${area.adm2_code}`).includes(query));
  const result = document.createDocumentFragment();
  for (const area of matches) {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.file = area.file;
    if (selection?.file === area.file) button.setAttribute("aria-current", "true");
    const label = document.createElement("span");
    const name = document.createElement("strong");
    name.textContent = titleFor(area);
    label.append(name);
    if (area.district) {
      const region = document.createElement("small");
      region.textContent = area.region;
      label.append(region);
    }
    const count = document.createElement("span");
    count.className = "count";
    count.textContent = pointCount(area.points);
    button.append(label, count);
    button.addEventListener("click", () => selectArea(area));
    item.append(button);
    result.append(item);
  }
  list.replaceChildren(result);
  element("result-count").textContent = matches.length
    ? `${matches.length} ${level === "region" ? (matches.length === 1 ? "region" : "regions") : (matches.length === 1 ? "district" : "districts")}`
    : "No matching areas.";
}

function resetPointLayer() {
  pointRequest?.abort();
  pointRequest = null;
  pointsLayer?.remove();
  pointsLayer = null;
  element("show-points").setAttribute("aria-pressed", "false");
  element("show-points").textContent = "Show points";
  element("point-message").hidden = true;
}

function updateHighlights(previous, next) {
  for (const area of [previous, next]) {
    const layer = area && areaLayers.get(area.file);
    if (layer) layer.setStyle(boundaryStyle(area));
  }
  if (next) areaLayers.get(next.file)?.bringToFront();
}

function selectArea(area) {
  const previous = selection;
  resetPointLayer();
  selection = area;
  updateHighlights(previous, area);
  for (const button of list.querySelectorAll("button")) {
    if (button.dataset.file === area.file) button.setAttribute("aria-current", "true");
    else button.removeAttribute("aria-current");
  }
  element("selection").hidden = false;
  element("selection-name").textContent = titleFor(area);
  element("selection-meta").textContent = area.district
    ? `${area.region} · ADM2 ${area.adm2_code}` : "Region";
  element("selection-count").textContent = area.points
    ? `${pointCount(area.points)} in the WPdx export.`
    : "No records assigned in the WPdx export.";
  const link = element("download");
  link.href = area.file;
  link.download = area.file.split("/").pop();
  element("show-points").hidden = !area.points || !map;
  const layer = areaLayers.get(area.file);
  if (layer) map.fitBounds(layer.getBounds(), { padding: [28, 35], maxZoom: 10, animate: false });
}

function clearSelection() {
  const previous = selection;
  selection = null;
  resetPointLayer();
  updateHighlights(previous, null);
  list.querySelector("[aria-current=true]")?.removeAttribute("aria-current");
  element("selection").hidden = true;
}

function drawBoundaries() {
  if (!map) return;
  boundaries?.remove();
  areaLayers.clear();
  boundaries = L.geoJSON(datasets[level], {
    style: feature => boundaryStyle(feature.properties),
    onEachFeature(feature, layer) {
      const area = feature.properties;
      areaLayers.set(area.file, layer);
      const tooltip = document.createElement("span");
      tooltip.textContent = `${labelFor(area)} · ${pointCount(area.points)}`;
      layer.bindTooltip(tooltip, { sticky: true });
      layer.on("click", () => {
        selectArea(area);
        if (window.matchMedia("(max-width: 700px)").matches) {
          element("selection").scrollIntoView({ block: "nearest" });
        }
      });
    }
  }).addTo(map);
}

function showMode(next) {
  clearSelection();
  level = next;
  for (const mode of modes) mode.setAttribute("aria-pressed", String(mode.dataset.level === level));
  search.value = "";
  search.placeholder = level === "region" ? "Search regions…" : "Search district or region…";
  renderList();
  drawBoundaries();
}

function setupMap() {
  map = L.map("map", { scrollWheelZoom: false, zoomSnap: 0.25, minZoom: 4, maxZoom: 16 });
  map.attributionControl.setPrefix(false);
  map.attributionControl.addAttribution(
    '<a href="https://github.com/Heed725/Tanzania_Admin_Shapefiles">Tanzania Admin Shapefiles</a> · <a href="https://www.waterpointdata.org/">WPdx</a>'
  );
  for (const [coordinates, name] of [
    [[-1.42, 33.2], "Lake Victoria"],
    [[-5.77, 29.7], "Lake Tanganyika"],
    [[-9.08, 41.02], "Indian Ocean"]
  ]) {
    L.tooltip({ permanent: true, direction: "center", className: "map-label", interactive: false })
      .setLatLng(coordinates).setContent(name).addTo(map);
  }
  drawBoundaries();
  nationalBounds = L.geoJSON(datasets.region).getBounds();
  resetView();
  element("reset-map").disabled = false;
}

function resetView() {
  map.fitBounds(nationalBounds, { padding: [28, 32], animate: false });
}

function pointPopup(feature) {
  const properties = feature.properties;
  const container = document.createElement("div");
  const name = document.createElement("strong");
  name.textContent = properties.water_source || `Water point ${properties.row_id}`;
  container.append(name);
  for (const value of [properties.status, properties.report_date, `WPdx row ${properties.row_id}`]) {
    if (!value) continue;
    const field = document.createElement("div");
    field.textContent = value;
    container.append(field);
  }
  return container;
}

async function togglePoints() {
  if (pointsLayer || pointRequest) {
    resetPointLayer();
    return;
  }
  const button = element("show-points");
  const status = element("point-message");
  const request = new AbortController();
  pointRequest = request;
  button.textContent = "Cancel loading";
  status.textContent = "Loading water points…";
  status.hidden = false;
  try {
    const data = await fetchJSON(selection.file, request.signal);
    if (pointRequest !== request) return;
    pointsLayer = L.geoJSON(data, {
      pointToLayer: (_, coordinates) => L.circleMarker(coordinates, {
        radius: 4, color: "#fff", weight: 1, fillColor: "#142d46", fillOpacity: 0.9
      }),
      onEachFeature: (feature, layer) => layer.bindPopup(() => pointPopup(feature))
    }).addTo(map);
    button.textContent = "Hide points";
    button.setAttribute("aria-pressed", "true");
    status.hidden = true;
  } catch (error) {
    if (pointRequest !== request) return;
    status.textContent = "Points could not load. The GeoJSON download is still available.";
    button.textContent = "Show points";
  } finally {
    if (pointRequest === request) pointRequest = null;
  }
}

async function initialize() {
  const mapMessage = element("map-message");
  try {
    [datasets.region, datasets.district] = await Promise.all([
      fetchJSON("assets/region-boundaries.geojson"),
      fetchJSON("assets/district-boundaries.geojson")
    ]);
  } catch (error) {
    mapMessage.textContent = "Area data could not load. Use the bulk downloads below.";
    element("result-count").textContent = "Area list unavailable.";
    return;
  }
  const regions = datasets.region.features;
  element("total-points").textContent = numbers.format(regions.reduce((sum, feature) => sum + feature.properties.points, 0));
  element("total-regions").textContent = numbers.format(regions.length);
  element("total-districts").textContent = numbers.format(datasets.district.features.length);
  renderList();
  for (const mode of modes) mode.addEventListener("click", () => showMode(mode.dataset.level));
  search.addEventListener("input", renderList);
  element("clear").addEventListener("click", () => {
    clearSelection();
    search.focus();
  });
  element("show-points").addEventListener("click", togglePoints);
  element("reset-map").addEventListener("click", resetView);
  if (typeof L === "undefined") {
    mapMessage.textContent = "The map could not load. Select an area from the list to download its data.";
    return;
  }
  setupMap();
  mapMessage.hidden = true;
}

initialize();
