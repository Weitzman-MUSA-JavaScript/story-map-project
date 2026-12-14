# Firearm violence across space and time in Philadelphia, PA, 2015–2025

[Open the story map](https://frogzorz.github.io/story-map-project/)

Jamie Song, MPH · MUSA 6110 · Fall 2026 · Professor Mjumbe Poe

AI assistance was used to draft and edit portions of this README.

Philadelphia's firearm injuries surged after the 2020 COVID-19 lockdown and then fell sharply after 2022. This scrollytelling story map asks how evenly that decline was shared across the city's census tracts. It is written for Philadelphia residents, community advocates, and public health and planning staff who want to see where the burden of firearm violence fell and where it has persisted, without needing a background in spatial statistics.

## The story

1. **The citywide trend.** A line graph of annual fatal and nonfatal shooting victims from 2015 to 2025 shows the pandemic-era peak (2,245 to 2,332 victims a year in 2020–2022) and the decline to 940 in 2025.
2. **From citywide counts to tract rates.** The map introduces census tracts and rates per 10,000 residents, and explains why a tract's burden is not the same as one resident's risk.
3. **2020–2022: the peak period.** A tract map of annual rates during the peak years.
4. **2023–2025: the recent decline.** The same map for the recent period, using the same color bins so the two can be compared directly.
5. **Where elevated burden persisted.** Each tract is compared with one historical benchmark in both periods. Of 408 tracts, 71 stayed above the benchmark (persistently elevated), 75 fell below it (previously elevated), 1 rose above it (newly elevated), 240 stayed below it, and 21 have no rate.

Readers can also search for a Philadelphia street address to find its tract, open any tract's values in a popup, and read every value in an accessible table without using the map.

## How rates and groups are calculated

- For each tract and period, the number of recorded shooting victims (fatal and nonfatal, excluding officer-involved shootings) is divided by the number of years and by the tract's 2020–2024 American Community Survey five-year population estimate, then multiplied by 10,000. Both periods use the same population estimate.
- Rates describe where shootings occurred, not where victims live.
- The benchmark is the 75th percentile of annual tract rates in 2015–2019, about 13.52 injuries per 10,000 residents per year. Each tract in each period is classified as at or above, or below, that fixed benchmark.
- The 21 tracts without a rate are Census special-use tracts, such as large parks and the airport, where a residential population rate would not be meaningful. Their boundaries and recorded counts remain visible.
- Citywide totals include victims whose location could not be assigned to a tract, so they are slightly higher than the sum of tract counts (6,832 and 3,682 citywide compared with 6,825 and 3,676 mapped for the two periods).

## Data sources

- Philadelphia Police Department shooting-victim records, May 21, 2026 extract: [OpenDataPhilly Shooting Victims](https://opendataphilly.org/datasets/shooting-victims/)
- U.S. Census Bureau 2020 census tract boundaries and [2020–2024 ACS five-year total population (B01003)](https://www.census.gov/programs-surveys/acs/data.html)
- [Census special-use tract criteria](https://www2.census.gov/geo/pdfs/partnerships/psap/G-650.pdf)
- Address lookup: [U.S. Census Bureau Geocoder](https://geocoding.geo.census.gov/geocoder/Geocoding_Services_API.html). Addresses are sent to the Census Bureau and are not stored by this site.
- Basemap: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors

The analysis was done in R. The site loads three exported files from `data/`: `city_year.json` (annual counts), `project1_tracts.geojson` (tract boundaries, counts, rates and groups) and `metadata.json` (definitions and provenance).

## Technical details

The site is plain HTML, CSS and JavaScript, built from the course's scrollytelling template, with [Leaflet](https://leafletjs.com/) for the map and a hand-drawn SVG for the line graph. It does not use a framework.

- `index.html`: the narrative and page structure
- `css/index.css`: layout and the shared color theme used across all three course projects; IBM Plex Sans is self-hosted in `css/fonts/`
- `js/index.js`: data loading, map, legend, popups and tables
- `js/city-chart.js`: the citywide line graph
- `js/map-styles.js`: rate bins and the transition color palette
- `js/slidedeck.js`, `js/story-controls.js` and `js/stage-transition.js`: scroll-driven chapters, the show/hide control and reduced-motion-aware fades
- `js/address-search.js`: the address lookup
- `scripts/site-tools.js`: data validation and packaging of the publishable site into `dist/`

Accessibility features include skip links, chapter navigation, keyboard-reachable controls, a show/hide control for the visualization, table alternatives for the chart and map, reduced-motion support and a colorblind-checked rate palette.

### Run and check locally

With Node 24:

```sh
npm ci --include=dev
npm test
npm run lint
python3 -m http.server 8000 --bind 127.0.0.1
```

Open <http://127.0.0.1:8000/>. To build the publishable copy, run `npm run check-data` and `npm run build:site`, then preview `dist/`.
