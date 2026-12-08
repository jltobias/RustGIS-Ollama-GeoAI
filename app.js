const presets = {
  bern: [7.4, 46.9, 7.5, 47],
  nyc: [-74.08, 40.68, -73.88, 40.84],
  amazon: [-60.1, -3.22, -59.85, -3.0],
};

const examples = [
  {
    title: "Sentinel-2 scene for a study box",
    kind: "rustgis",
    topic: "Imagery · STAC",
    summary: "Discover one low-cloud scene and add its true-color asset to the map.",
    prompt: "Search Element 84 Earth Search for Sentinel-2 Level-2A items in bbox [7.40, 46.90, 7.50, 47.00] during July 2024 with at most 20% cloud cover. Show the candidate dates, cloud cover, and available assets. Add one suitable visual asset, zoom to it, and tell me the item ID and data license.",
    source: "Element 84 Earth Search / Copernicus Sentinel data",
    href: "https://rustgis.app/user-guide/web-data/#stac-catalogs",
  },
  {
    title: "Vegetation contrast from red and NIR",
    kind: "rustgis",
    topic: "Remote sensing · NDVI",
    summary: "Use a small Sentinel-2 area and inspect the index scale and cloud masking.",
    prompt: "For bbox [7.40, 46.90, 7.50, 47.00] in July 2024, find one low-cloud Sentinel-2 Level-2A item from Earth Search. Check whether red, NIR, and scene-classification assets exist. If RustGIS can compute NDVI for this item and area, make a named NDVI layer, explain cloud/no-data handling, and show the value range. If it cannot, stop after identifying the exact item and assets.",
    source: "Element 84 Earth Search / Copernicus Sentinel data",
    href: "https://rustgis.app/user-guide/web-data/#stac-catalogs",
  },
  {
    title: "Road access buffer",
    kind: "rustgis",
    topic: "Vector analysis · OSM",
    summary: "Find roads, make a metric buffer, and check the projection before interpreting distance.",
    prompt: "In the current study area, find a public OpenStreetMap road layer using RustGIS web-data tools. Tell me its source and license. After I choose a road layer, make a 500 meter buffer named Road access 500 m, using a suitable metric CRS or geodesic method. Report the method and style the buffer with a transparent fill.",
    source: "© OpenStreetMap contributors",
    href: "https://rustgis.app/user-guide/web-data/",
  },
  {
    title: "Terrain slope with Whitebox tools",
    kind: "rustgis",
    topic: "Terrain · Whitebox/GeoLibre",
    summary: "Load a DEM and run slope with units and resolution made explicit.",
    prompt: "For a small U.S. study area already shown on the map, help me obtain a suitable USGS 3DEP elevation raster. Tell me its resolution, vertical units, and acquisition metadata. After I approve and add the DEM, use the available Whitebox/GeoLibre Slope tool to create a layer named Slope degrees. If the tool suite is not loaded, tell me how to load it and stop before analysis.",
    source: "U.S. Geological Survey, 3DEP",
    href: "https://rustgis.app/user-guide/analysis/#geolibre-tools",
  },
  {
    title: "Compare population surfaces",
    kind: "advanced",
    topic: "Population · WorldPop",
    summary: "Use the STAC Browser for discovery, then import a selected raster into RustGIS.",
    prompt: "I will use the JupyterLite STAC Browser to find a WorldPop population asset for my study box and reference year. Help me inspect the exact product, year, units, resolution, and license. Once I provide a public raster URL or local file, add it to RustGIS and make a map. Do not infer population values from the metadata footprint alone.",
    source: "WorldPop, University of Southampton",
    href: "https://jltobias.github.io/JupyterLite-STAC-Browser/explorer/",
  },
  {
    title: "TerrIO raster preparation",
    kind: "advanced",
    topic: "Raster I/O · TerrIO",
    summary: "Prepare a clipped or converted COG outside RustGIS, then load it as a layer.",
    prompt: "I want to prepare a COG for my study area with TerrIO before adding it to RustGIS. Tell me which source raster, CRS, crop window, nodata value, and resolution to inspect. Give me a reproducible TerrIO command only after I supply the exact input file and target bounds. Then explain how to add the result to RustGIS and verify the extent.",
    source: "TerrIO / original raster provider",
    href: "https://terrio.opengeos.org/",
  },
  {
    title: "GeoAI feature extraction",
    kind: "advanced",
    topic: "Python · GeoAI",
    summary: "Plan a separate Python workflow and bring its georeferenced output back to RustGIS.",
    prompt: "I have georeferenced imagery for a small study area and want to evaluate GeoAI object extraction in Python. Help me specify the task, model, input resolution, validation labels, confidence threshold, and export format. Do not claim a model ran inside RustGIS. Once I provide an output GeoJSON or GeoTIFF, help me add it to RustGIS and assess positional accuracy.",
    source: "GeoAI / original imagery provider",
    href: "https://opengeoai.org/",
  },
  {
    title: "Overture building context",
    kind: "rustgis",
    topic: "Open data · Buildings",
    summary: "Add building footprints for a small box and style them with imagery.",
    prompt: "For the current small study area, find Overture Maps building footprints using RustGIS's web-data tools. Before adding them, report the release, coverage, data volume estimate, and required attribution. Add a bounded subset, style outlines over the basemap, and count the loaded features. Do not treat the count as all buildings on the ground.",
    source: "Overture Maps Foundation",
    href: "https://rustgis.app/user-guide/web-data/#overture-maps",
  },
];

const $ = (selector) => document.querySelector(selector);
const tabs = [...document.querySelectorAll('[data-tab]')];
const panels = [...document.querySelectorAll('[data-panel]')];

function showTab() {
  const wanted = location.hash.slice(1);
  const active = panels.some((p) => p.dataset.panel === wanted) ? wanted : 'home';
  for (const panel of panels) panel.hidden = panel.dataset.panel !== active;
  for (const tab of tabs) {
    const selected = tab.dataset.tab === active;
    tab.classList.toggle('active', selected);
    if (selected) tab.setAttribute('aria-current', 'page');
    else tab.removeAttribute('aria-current');
  }
}

function number(id) { const value = document.getElementById(id).value; return value.trim() === '' ? NaN : Number(value); }
function display(n) { return Number.isInteger(n) ? String(n) : String(Number(n.toFixed(6))); }

function makePrompt() {
  const [west, south, east, north] = ['west', 'south', 'east', 'north'].map(number);
  const start = $('#start').value;
  const end = $('#end').value;
  let error = '';
  if (![west, south, east, north].every(Number.isFinite)) error = 'Enter four numeric coordinates.';
  else if (west < -180 || east > 180 || south < -90 || north > 90 || west >= east || south >= north) error = 'Use valid WGS 84 bounds with west < east and south < north.';
  else if (!start || !end || start > end) error = 'Choose a valid date range with From before Through.';
  $('#bbox-error').textContent = error;
  $('#bbox-error').hidden = !error;
  $('#copy-generated').disabled = Boolean(error);
  if (error) { $('#generated-prompt').textContent = 'Correct the fields to generate a prompt.'; return; }
  const bbox = `[${[west, south, east, north].map(display).join(', ')}]`;
  const period = `${start} through ${end}`;
  const goal = $('#question').value;
  const tasks = {
    vegetation: `Search Element 84 Earth Search for Sentinel-2 Level-2A items in WGS 84 bbox ${bbox} from ${period}, with at most 20% cloud cover. List a few candidate item IDs, dates, cloud cover values, and available visual/red/NIR assets. Add one suitable visual asset to the map and zoom to the study area. If supported, explain how to make an NDVI layer; ask before using a different source or date.`,
    imagery: `Search Element 84 Earth Search for Sentinel-2 Level-2A items in WGS 84 bbox ${bbox} from ${period}, with at most 20% cloud cover. Compare candidates by date and cloud cover, add one suitable visual asset, and zoom to the study area.`,
    terrain: `For WGS 84 bbox ${bbox}, find a suitable public elevation source and report coverage, resolution, vertical units, license, and download size before adding one bounded raster. If a DEM is added, tell me how to run slope in degrees with the available RustGIS or Whitebox/GeoLibre tools; do not run a tool that is not loaded.`,
  };
  $('#generated-prompt').textContent = `${tasks[goal]}\n\nAfter each step, state which layer or item was actually added and its source. Stop if data, permissions, or tools are unavailable.`;
}

async function copyText(value, button) {
  try {
    await navigator.clipboard.writeText(value);
    const original = button.textContent;
    button.textContent = 'Copied';
    window.setTimeout(() => { button.textContent = original; }, 1800);
  } catch {
    const field = document.createElement('textarea');
    field.value = value;
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.append(field);
    field.select();
    const ok = document.execCommand('copy');
    field.remove();
    button.textContent = ok ? 'Copied' : 'Select and copy the prompt';
  }
}

function renderExamples(filter = 'all') {
  const list = $('#example-list');
  list.replaceChildren();
  for (const item of examples.filter((example) => filter === 'all' || example.kind === filter)) {
    const card = document.createElement('article');
    card.className = 'card example-card';
    const meta = document.createElement('div');
    meta.className = 'example-meta';
    const tag = document.createElement('span');
    tag.className = 'tag';
    tag.textContent = item.topic;
    const stage = document.createElement('span');
    stage.className = `tag ${item.kind === 'advanced' ? 'advanced' : ''}`;
    stage.textContent = item.kind === 'advanced' ? 'Separate tool or agent' : 'RustGIS workflow';
    meta.append(tag, stage);
    const title = document.createElement('h3'); title.textContent = item.title;
    const summary = document.createElement('p'); summary.textContent = item.summary;
    const prompt = document.createElement('pre'); prompt.textContent = item.prompt;
    const button = document.createElement('button'); button.type = 'button'; button.className = 'button primary'; button.textContent = 'Copy prompt';
    button.addEventListener('click', () => copyText(item.prompt, button));
    const actions = document.createElement('div'); actions.className = 'card-actions'; actions.append(button);
    const link = document.createElement('a'); link.href = item.href; link.target = '_blank'; link.rel = 'noopener noreferrer'; link.textContent = `${item.source} ↗`;
    const links = document.createElement('div'); links.className = 'example-links'; links.append('Source / guide: ', link);
    card.append(meta, title, summary, prompt, actions, links);
    list.append(card);
  }
}

window.addEventListener('hashchange', showTab);
showTab();
$('#preset').addEventListener('change', (event) => {
  const box = presets[event.target.value];
  if (box) ['west', 'south', 'east', 'north'].forEach((id, i) => { document.getElementById(id).value = box[i]; });
  makePrompt();
});
$('#bbox-form').addEventListener('input', (event) => {
  if (['west', 'south', 'east', 'north'].includes(event.target.id)) $('#preset').value = 'custom';
  makePrompt();
});
$('#copy-generated').addEventListener('click', () => copyText($('#generated-prompt').textContent, $('#copy-generated')));
document.querySelectorAll('[data-filter]').forEach((button) => button.addEventListener('click', () => {
  document.querySelectorAll('[data-filter]').forEach((b) => b.classList.toggle('active', b === button));
  renderExamples(button.dataset.filter);
}));
makePrompt();
renderExamples();
