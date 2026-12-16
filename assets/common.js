window.DevIntel = {
  esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  },
  downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  },
  exportJSON(filename, rows) {
    this.downloadFile(filename, JSON.stringify(rows, null, 2), 'application/json');
  },
  exportCSV(filename, rows) {
    if (!rows || !rows.length) return;
    const keys = Array.from(new Set(rows.flatMap(r => Object.keys(r))));
    const csvCell = v => {
      const s = typeof v === 'object' && v !== null ? JSON.stringify(v) : String(v ?? '');
      return '"' + s.replace(/"/g, '""') + '"';
    };
    const lines = [keys.join(',')].concat(rows.map(r => keys.map(k => csvCell(r[k])).join(',')));
    this.downloadFile(filename, lines.join('\n'), 'text/csv;charset=utf-8');
  },
  renderNav(activeSlug) {
    const links = [
      ['index.html', 'All Free Tools', 'home'],
      ['cisa-kev-checker.html', 'CISA KEV', 'cisa'],
      ['ats-jobs-explorer.html', 'ATS Jobs', 'ats'],
      ['defi-yield-screener.html', 'DeFi Yields', 'defi'],
      ['clinical-trials-finder.html', 'Clinical Trials', 'trials'],
      ['fda-regtech-monitor.html', 'FDA & RegTech', 'fda'],
      ['hn-github-scout.html', 'HN & GitHub', 'hn']
    ];
    const el = document.getElementById('topNav');
    if (!el) return;
    el.innerHTML = `
      <div class="nav-inner">
        <a class="brand" href="index.html">DevIntel Free Tools</a>
        <div class="nav-links">
          ${links.map(([href, label, id]) => `<a href="${href}" class="${id === activeSlug ? 'active' : ''}">${label}</a>`).join('')}
          <a href="https://alexgootvn4-0605.github.io/dev-intel-hub/" target="_blank" rel="noopener">20 Apify Actors</a>
          <a href="https://alexgootvn4-0605.github.io/devintel-studio/" target="_blank" rel="noopener">Agency</a>
        </div>
      </div>`;
  }
};
