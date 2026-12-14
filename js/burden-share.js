// share of residents and of mapped firearm injuries held by each transition group
const groups = ['Persistently elevated', 'Previously elevated', 'Newly elevated', 'Consistently below'];

function burdenShares(features) {
  const totals = { population: 0, peak: 0, recent: 0 };
  const rows = new Map(groups.map((g) => [g, { group: g, tracts: 0, population: 0, peak: 0, recent: 0 }]));
  for (const { properties: p } of features) {
    const population = p.fixed_population || 0;
    const peak = p.peak_count || 0;
    const recent = p.recent_count || 0;
    totals.population += population;
    totals.peak += peak;
    totals.recent += recent;
    const row = rows.get(p.transition);
    if (!row) continue;
    row.tracts += 1;
    row.population += population;
    row.peak += peak;
    row.recent += recent;
  }
  const pct = (part, whole) => (whole > 0 ? (100 * part) / whole : null);
  return [...rows.values()].map((row) => ({
    ...row,
    populationShare: pct(row.population, totals.population),
    peakShare: pct(row.peak, totals.peak),
    recentShare: pct(row.recent, totals.recent),
    decline: row.peak > 0 ? (100 * (row.peak - row.recent)) / row.peak : null,
  }));
}

function formatShare(value) {
  if (value === null) return 'n/a';
  return value > 0 && value < 1 ? '<1%' : `${Math.round(value)}%`;
}

function renderBurdenShares(tbody, features) {
  tbody.replaceChildren(...burdenShares(features).map((row) => {
    const tr = document.createElement('tr');
    const th = document.createElement('th');
    th.scope = 'row';
    th.textContent = `${row.group} (${row.tracts})`;
    tr.append(th);
    for (const value of [row.populationShare, row.peakShare, row.recentShare]) {
      const td = document.createElement('td');
      const bar = document.createElement('span');
      bar.className = 'share-bar';
      bar.style.width = `${value ?? 0}%`;
      bar.setAttribute('aria-hidden', 'true');
      td.append(formatShare(value), bar);
      tr.append(td);
    }
    return tr;
  }));
}

export { burdenShares, formatShare, renderBurdenShares };
