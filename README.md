# RustGIS · Ollama · GeoAI

![Conceptual geospatial study area with terrain, data layers, and an AI conversation](assets/splash.jpg)

**[Launch the live RustGIS-Ollama-GeoAI companion](https://jltobias.github.io/RustGIS-Ollama-GeoAI/)** · [Open the RustGIS map and AI Assistant](https://web.rustgis.app/) · [Install RustGIS desktop](https://rustgis.app/installation/)

An independent field guide for turning a study-area question into a map. The [live companion](https://jltobias.github.io/RustGIS-Ollama-GeoAI/) has **Training** and **Examples** tabs, annotated RustGIS screenshots, a bounding-box prompt builder, and copyable analysis prompts. The actual map and chat run in [RustGIS](https://rustgis.app/) using its built-in [AI Assistant](https://rustgis.app/user-guide/assistant/) and your local [Ollama](https://ollama.com/). The companion's GitHub Pages deployment was verified on December 8, 2026.

## First map

1. Start Ollama locally with a tool-capable model, for example `ollama pull qwen3` and `ollama serve`. In RustGIS, open **Analyze → AI Assistant**, select **Ollama (local)** and that model. The default server is `http://localhost:11434`. The hosted web app needs Ollama to allow the origin `https://web.rustgis.app`; see [RustGIS's provider guide](https://rustgis.app/user-guide/assistant/#choosing-a-model).
2. Open the [companion](https://jltobias.github.io/RustGIS-Ollama-GeoAI/), choose a study-area preset or enter a WGS 84 box in `west, south, east, north` order, and copy a prompt into RustGIS's chat.
3. Ask RustGIS to search [STAC](https://rustgis.app/user-guide/web-data/#stac-catalogs) or other [web data](https://rustgis.app/user-guide/web-data/), inspect an item's metadata and license, and add a selected asset. RustGIS requests approval for network actions.
4. Try a built-in geoprocessing tool or load the optional [Whitebox and GeoLibre suite](https://rustgis.app/user-guide/analysis/#geolibre-tools). Inspect the resulting layer, resolution, units, and provenance before publication.

The companion does **not** send prompts to Ollama or inject layers into a separate RustGIS tab. RustGIS owns the map, assistant, data access, and analyses. The examples are starting prompts; results depend on the model, live data, selected layers, permissions, and software version. Desktop and web capabilities differ; the training labels desktop-only steps.

## Explore

| Resource | Purpose |
| --- | --- |
| [Training tab](https://jltobias.github.io/RustGIS-Ollama-GeoAI/#training) | Illustrated first map and Ollama setup |
| [Examples tab](https://jltobias.github.io/RustGIS-Ollama-GeoAI/#examples) | Prompts for imagery, population, terrain, roads, TerrIO, and GeoAI |
| [STAC Browser](https://jltobias.github.io/JupyterLite-STAC-Browser/explorer/) | Independently inspect catalog metadata and study extents |
| [References](REFERENCES.md) | Publication and software citations |

## Data and attribution

No third-party geospatial dataset is bundled. The splash is [original AI-generated conceptual artwork](assets/ARTWORK.md), **not** a satellite image or analysis result. Training embeds three screenshots from [RustGIS documentation](https://rustgis.app/) at their original host, with visible credit. Check each data item's specific metadata, license, acquisition date, resolution, and attribution before publishing a map.

| Source | Example use and required credit |
| --- | --- |
| [Element 84 Earth Search](https://earth-search.aws.element84.com/v1) | Discovery of Sentinel-2 Level-2A. Credit **Copernicus Sentinel data / European Union** and cite the exact item/product; see [Copernicus terms](https://dataspace.copernicus.eu/terms-and-conditions). |
| [USGS 3D Elevation Program](https://www.usgs.gov/3d-elevation-program) | U.S. elevation/LiDAR. Credit **U.S. Geological Survey, 3DEP** and record tile/product/date. |
| [OpenStreetMap](https://www.openstreetmap.org/copyright) | Roads. Credit **© OpenStreetMap contributors** and follow ODbL terms. |
| [WorldPop](https://www.worldpop.org/) | Population. Credit **WorldPop, University of Southampton**, plus the exact product's citation and license. |
| [Overture Maps Foundation](https://docs.overturemaps.org/attribution/) | Buildings. Follow the release's per-theme attribution and license. |

### Cite RustGIS, TerrIO, and GeoAI

Following the [official RustGIS citation guide](https://rustgis.app/citation/):

> Wu, Q., Rincón Albarracín, J. G., Filho, E., Hofbauer, D., Fitzgerald, M., & Strebel, D. (2026). *RustGIS: A fast, free and open-source GIS in pure Rust for mapping, analyzing and sharing geospatial data* [Computer software]. Zenodo. [https://doi.org/10.5281/zenodo.23633281](https://doi.org/10.5281/zenodo.23633281).

Following the [official TerrIO citation guide](https://terrio.dev/citation/):

> Wu, Q., & Fitzgerald, M. (2026). *terrio: Pure-Rust geospatial raster, vector and point cloud data I/O* [Computer software]. Zenodo. [https://doi.org/10.5281/zenodo.23642204](https://doi.org/10.5281/zenodo.23642204).

Following [GeoAI's preferred JOSS citation](https://github.com/opengeos/geoai/blob/main/CITATION.cff):

> Wu, Q. (2026). GeoAI: A Python package for integrating artificial intelligence with geospatial data analysis and visualization. *Journal of Open Source Software, 11*(118), 9605. [https://doi.org/10.21105/joss.09605](https://doi.org/10.21105/joss.09605).

Also cite the particular software versions and any relevant dependencies or data sources. Other references, including [WhiteboxTools](https://www.whiteboxgeo.com/whitebox-geospatial-analysis-tools/) and [Ollama](https://github.com/ollama/ollama), are in [REFERENCES.md](REFERENCES.md).

## Related work and roadmap

The question-to-map idea draws on [Global Nature Watch Horizon](https://horizon.globalnaturewatch.org/) and these projects by [jltobias](https://github.com/jltobias): [STAC Browser](https://github.com/jltobias/JupyterLite-STAC-Browser), [C3S Atlas](https://github.com/jltobias/JupyterLite-C3S-Atlas), [zarr-sql-views](https://github.com/jltobias/JupyterLite-zarr-sql-views), [terrio](https://github.com/jltobias/JupyterLite-terrio), [Population Data Comparison](https://github.com/jltobias/JupyterLite-Population-Data-Comparison), [EO Satellite Guide](https://github.com/jltobias/JupyterLite-EO-Satellite-Guide), and [NASA ARSET Experiments](https://github.com/jltobias/JupyterLite-NASA-ARSET-Experiments). They are linked learning resources, not bundled dependencies.

This first release is a training and prompt companion. A future integration could use a [RustGIS plugin](https://rustgis.app/plugins/) or [MCP relay](https://rustgis.app/mcp/) for a single in-app panel, automatic catalog ranking, and provenance-aware exports. Direct control of another RustGIS browser tab is not claimed. Python, [TerrIO](https://terrio.opengeos.org/), and [GeoAI](https://opengeoai.org/) are optional separate workflows until integrated and tested.

## Run and publish

The companion is plain HTML/CSS/JavaScript with no build dependencies. Run `python -m http.server 8000`, then open `http://localhost:8000/`. The [Pages workflow](.github/workflows/pages.yml) publishes the static site from `main`; this repository's **Settings → Pages → Source** is configured as **GitHub Actions**. The site stores no prompts, coordinates, or Ollama credentials. Outbound links and RustGIS-hosted screenshots load from their named providers.

Independent educational project, not an official RustGIS, TerrIO, GeoAI, Ollama, or Global Nature Watch product. Original code and text are [MIT licensed](LICENSE); third-party material keeps its own terms.
