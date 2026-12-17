// Provide the same information as the map tooltips without requiring a mouse.
function getMapDataRows(slideId, features, options) {
  return features.map(({ properties: p }) => {
    if (slideId === 'second-slide' || slideId === 'third-slide') {
      const featured = slideId === 'third-slide' && p.COUNTY_NAME === 'CENTRE';
      return `${p.COUNTY_NAME} County${featured ? ' — featured' : ''}`;
    }
    if (slideId === 'fourth-slide') {
      return `Senate District ${p.LEG_DISTRI} — Home county: ${p.HOME_COUNT}`;
    }
    if (slideId === 'seventh-slide' || slideId === 'eighth-slide') {
      return `Ward ${p.ward}, Division ${p.division} — Seats filled: ${p.filled_seats}/2. Committee Persons: ${p.committeeperson_1}; ${p.committeeperson_2}.`;
    }
    if (slideId === 'fifth-slide') {
      return `Ward ${p.DemWard}${['39', '40', '66'].includes(p.ward_num) ? ' — split ward' : ''}`;
    }
    const status = p.Open === 'Yes' ? 'Open' : 'Closed';
    const year = p.Open === 'Yes' && p.YearOpened ? `; opened: ${p.YearOpened}` : '';
    const featured = options?.featuredWards?.includes(p.DemWard) ? ' — featured' : '';
    return `Ward ${p.DemWard} — ${status}${year}${featured}`;
  }).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
}

function addMapData(slides, deck) {
  for (const slide of slides) {
    if (slide.id === 'title-slide' || slide.dataset.image) continue;

    const details = document.createElement('details');
    details.className = 'map-data';
    const summary = document.createElement('summary');
    summary.textContent = 'View map data';
    summary.setAttribute('aria-label', `View map data for ${slide.querySelector('h2').textContent}`);
    const panel = document.createElement('div');
    details.append(summary, panel);
    slide.append(details);

    let loaded = false;
    details.addEventListener('toggle', async () => {
      if (!details.open || loaded) return;
      loaded = true;
      panel.textContent = 'Loading map data…';

      try {
        const collection = await deck.getSlideFeatureCollection(slide);
        const rows = getMapDataRows(slide.id, collection.features, deck.slideOptions[slide.id]);
        const label = document.createElement('label');
        label.textContent = 'Filter map data';
        const input = document.createElement('input');
        input.type = 'search';
        input.id = `${slide.id}-map-filter`;
        label.htmlFor = input.id;
        const status = document.createElement('p');
        status.setAttribute('role', 'status');
        const list = document.createElement('ul');
        const more = document.createElement('button');
        more.type = 'button';
        more.textContent = 'Show more results';
        let limit = 30;

        const render = () => {
          const query = input.value.toLowerCase().trim();
          const matches = rows.filter((row) => row.toLowerCase().includes(query));
          list.replaceChildren();
          for (const row of matches.slice(0, limit)) {
            const item = document.createElement('li');
            item.textContent = row;
            list.append(item);
          }
          status.textContent = `Showing ${Math.min(limit, matches.length)} of ${matches.length} matching features.`;
          more.hidden = matches.length <= limit;
        };
        input.addEventListener('input', () => {
          limit = 30;
          render();
        });
        more.addEventListener('click', () => {
          limit += 30;
          render();
          if (more.hidden) input.focus();
        });
        panel.replaceChildren(label, input, status, list, more);
        render();
      } catch {
        panel.textContent = 'Map data could not be loaded. Close and reopen this section to retry.';
        loaded = false;
      }
    });
  }
}

export { addMapData };
