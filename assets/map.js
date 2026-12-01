"use strict";

const element = id => document.getElementById(id);
const numbers = new Intl.NumberFormat("en");
const datasets = {};
const areaLayers = new Map();
const modes = document.querySelectorAll("[data-level]");
const search = element("area-search");
const list = element("area-list");
const areaNames = { region: "region", district: "district", council: "council" };
const searchPlaceholders = {
  region: "Search regions…",
  district: "Search district or region…",
  council: "Search council, district, or region…"
};
const requestedCouncil = new URLSearchParams(location.search).get("council");
let level = "council";
let selection = null;
let map;
let boundaries;
let nationalBounds;
let pointsLayer;
let pointRequest;
let pointData = [];
let matchingPoints = [];
let categoriesRequest;
let councilMembersRequest;
const unknown = "Not categorized by WPdx";
const conditionColors = new Map([
  ["Functional", "#138457"],
  ["Functional, needs repair", "#ad6800"],
  ["Functional, not in use", "#1766a3"],
  ["Non-Functional", "#c23c46"],
  ["Non-Functional, dry season", "#ab547e"],
  ["Abandoned/Decommissioned", "#5b4b79"],
  ["Others", "#526776"]
]);
const fallbackColor = "#526776";

const dimensions = [
  { id: "filter-source", category: "water_source_category", detail: "water_source" },
  { id: "filter-technology", category: "water_tech_category", detail: "water_tech" },
  { id: "filter-status", category: "status" },
  { id: "filter-facility", category: "facility_type" }
];

const titleFor = area => area.council || area.district || area.region;
const labelFor = area => area.council
  ? `${area.council}, ${area.district}, ${area.region}`
  : area.district ? `${area.district}, ${area.region}` : area.region;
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
    .filter(area => searchKey(`${labelFor(area)} ${area.adm2_code} ${area.council_code || ""} ${area.council_name || ""}`).includes(query));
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
      region.textContent = area.council ? `${area.district} · ${area.region}` : area.region;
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
    ? `${matches.length} ${areaNames[level]}${matches.length === 1 ? "" : "s"}`
    : "No matching areas.";
}

function resetPointLayer() {
  pointRequest?.abort();
  pointRequest = null;
  pointsLayer?.remove();
  pointsLayer = null;
  pointData = [];
  matchingPoints = [];
  element("point-tools").hidden = true;
  element("point-legend").hidden = true;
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
  element("selection-meta").textContent = area.council
    ? `${area.district} · ${area.region} · ${area.council_code}`
    : area.district ? `${area.region} · ADM2 ${area.adm2_code}` : "Region";
  element("download-message").hidden = true;
  element("selection-count").textContent = area.points
    ? `${pointCount(area.points)} in the WPdx export.`
    : "No records assigned in the WPdx export.";
  const link = element("download");
  link.href = area.council ? "tanzania-water-points-by-council.zip" : area.file;
  link.download = link.getAttribute("href").split("/").pop();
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
  search.placeholder = searchPlaceholders[level];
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
  for (const [label, value] of [
    ["Source group", properties.water_source_category],
    ["Technology", properties.water_tech || properties.water_tech_category],
    ["Facility type", properties.facility_type],
    ["Reported condition", properties.status],
    ["Council", properties.council],
    ["Reported on", properties.report_date],
    ["WPdx row", properties.row_id]
  ]) {
    if (!value) continue;
    const field = document.createElement("div");
    field.textContent = `${label}: ${value}`;
    container.append(field);
  }
  return container;
}

function pointCategories() {
  categoriesRequest ??= fetchJSON("assets/point-categories.json").catch(error => {
    categoriesRequest = null;
    throw error;
  });
  return categoriesRequest;
}

function categoryValue(dictionary, key, rowId) {
  const match = Object.hasOwn(dictionary.exceptions, rowId)
    ? dictionary.exceptions[rowId] : dictionary.defaults[key ?? ""];
  return typeof match === "string" && match ? match : null;
}

function categorize(feature, metadata) {
  const p = feature.properties;
  return { ...feature, properties: {
    ...p,
    water_source_category: categoryValue(metadata.source, p.water_source, p.row_id),
    water_tech_category: categoryValue(metadata.technology, p.water_tech, p.row_id),
    facility_type: categoryValue(metadata.facility, p.water_source, p.row_id)
  }};
}

function prepareFilters() {
  for (const { id, category, detail } of dimensions) {
    const select = element(id);
    const groups = new Map();
    for (const { properties } of pointData) {
      const group = properties[category] || unknown;
      if (!groups.has(group)) groups.set(group, new Set());
      const details = groups.get(group);
      const value = detail && properties[detail];
      if (value && value !== group) details.add(value);
    }
    const options = [new Option("All", "")];
    for (const group of [...groups.keys()].sort((a, b) => a.localeCompare(b))) {
      const details = groups.get(group);
      options.push(new Option(group, JSON.stringify([group])));
      for (const type of [...details].sort((a, b) => a.localeCompare(b))) {
        options.push(new Option(`↳ ${type}`, JSON.stringify([group, type])));
      }
    }
    select.replaceChildren(...options);
  }
}

function activeFilters() {
  return dimensions.flatMap(({ id, category, detail }) => {
    const chosen = element(id).value;
    if (!chosen) return [];
    const [group, type] = JSON.parse(chosen);
    return [{ category, detail, group, type }];
  });
}

function updateConditionLegend(points) {
  const counts = new Map();
  for (const { properties } of points) {
    const condition = properties.status || "Condition unrecorded";
    counts.set(condition, (counts.get(condition) ?? 0) + 1);
  }
  const entries = [...counts].sort((a, b) => b[1] - a[1]);
  element("condition-legend").replaceChildren(...entries.map(([status, count]) => {
    const entry = document.createElement("span");
    const swatch = document.createElement("i");
    swatch.style.backgroundColor = conditionColors.get(status) || fallbackColor;
    entry.append(swatch, `${status} (${numbers.format(count)})`);
    return entry;
  }));
  element("point-legend").hidden = !entries.length;
}

function drawPoints() {
  const filters = activeFilters();
  matchingPoints = pointData.filter(({ properties }) => filters.every(({ category, detail, group, type }) =>
    (properties[category] || unknown) === group && (!type || properties[detail] === type)
  ));
  pointsLayer?.remove();
  pointsLayer = L.geoJSON({ type: "FeatureCollection", features: matchingPoints }, {
    pointToLayer: (feature, coordinates) => L.circleMarker(coordinates, {
      radius: 4.5, color: "#fff", weight: 1,
      fillColor: conditionColors.get(feature.properties.status) || fallbackColor, fillOpacity: 0.94
    }),
    onEachFeature: (feature, layer) => layer.bindPopup(() => pointPopup(feature))
  }).addTo(map);
  element("filtered-count").textContent = `${numbers.format(matchingPoints.length)} of ${pointCount(pointData.length)} shown.`;
  const download = element("download-filtered");
  download.disabled = !matchingPoints.length;
  download.textContent = filters.length ? "↓ Download filtered GeoJSON" : "↓ Download categorized GeoJSON";
  element("clear-filters").disabled = !filters.length;
  updateConditionLegend(matchingPoints);
}

function downloadFeatures(features, filename) {
  const output = JSON.stringify({ type: "FeatureCollection", features });
  const url = URL.createObjectURL(new Blob([output], { type: "application/geo+json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function downloadFiltered() {
  if (!selection || !matchingPoints.length) return;
  downloadFeatures(matchingPoints, selection.file.split("/").pop().replace(/\.geojson$/i, "-categorized.geojson"));
}

async function fetchArea(area, signal) {
  if (!area.council) return fetchJSON(area.file, signal);
  if (!area.points) return { type: "FeatureCollection", features: [] };
  councilMembersRequest ??= fetchJSON("assets/council-member-ids.json").catch(error => {
    councilMembersRequest = null;
    throw error;
  });
  const [district, allMembers] = await Promise.all([
    fetchJSON(area.source_file, signal), councilMembersRequest
  ]);
  const members = new Set(allMembers[area.council_code]);
  const features = district.features.filter(feature => members.has(feature.id)).map(feature => ({
    ...feature,
    properties: {
      ...feature.properties, council: area.council, council_name: area.council_name,
      council_code: area.council_code
    }
  }));
  if (features.length !== area.points) throw new Error("Council records do not match the download index.");
  return { type: "FeatureCollection", features };
}

async function downloadArea(event) {
  const area = selection;
  if (!area?.council) return;
  event.preventDefault();
  const status = element("download-message");
  status.textContent = "Preparing council GeoJSON…";
  status.hidden = false;
  try {
    const data = await fetchArea(area);
    downloadFeatures(data.features, area.file.split("/").pop());
    if (selection === area) status.hidden = true;
  } catch (error) {
    if (selection === area) status.textContent = "Council GeoJSON could not load. Use All councils ZIP below.";
  }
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
    const [data, metadata] = await Promise.all([
      fetchArea(selection, request.signal),
      pointCategories()
    ]);
    if (pointRequest !== request) return;
    pointData = data.features.map(feature => categorize(feature, metadata));
    prepareFilters();
    drawPoints();
    element("point-tools").hidden = false;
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
    [datasets.region, datasets.district, datasets.council] = await Promise.all([
      fetchJSON("assets/region-boundaries.geojson"),
      fetchJSON("assets/district-boundaries.geojson"),
      fetchJSON("assets/council-boundaries.geojson")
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
  const council = datasets.council.features.find(f => f.properties.council_code === requestedCouncil);
  element("total-councils").textContent = numbers.format(datasets.council.features.length);
  renderList();
  for (const mode of modes) mode.addEventListener("click", () => showMode(mode.dataset.level));
  search.addEventListener("input", renderList);
  element("clear").addEventListener("click", () => {
    clearSelection();
    search.focus();
  });
  element("show-points").addEventListener("click", togglePoints);
  for (const { id } of dimensions) element(id).addEventListener("change", drawPoints);
  element("clear-filters").addEventListener("click", () => {
    for (const { id } of dimensions) element(id).value = "";
    drawPoints();
  });
  element("download-filtered").addEventListener("click", downloadFiltered);
  element("download").addEventListener("click", downloadArea);
  element("reset-map").addEventListener("click", resetView);
  if (typeof L === "undefined") {
    if (council) selectArea(council.properties);
    mapMessage.textContent = "The map could not load. Select an area from the list to download its data.";
    return;
  }
  setupMap();
  if (council) selectArea(council.properties);
  mapMessage.hidden = true;
}

initialize();
