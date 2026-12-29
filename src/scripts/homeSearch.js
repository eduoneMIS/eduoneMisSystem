// 首頁教學搜尋：即時篩選「細項教學」清單；沒有 JS 時搜尋列不顯示，所有教學照常呈現。

const dock = document.getElementById('search-dock');
const input = document.getElementById('tutorial-search');
const clearButton = document.getElementById('search-clear');
const count = document.getElementById('search-count');
const empty = document.getElementById('search-empty');
const rows = Array.from(document.querySelectorAll('#tutorial-list .tutorial-row'));

if (dock && input && count && empty) {
  dock.hidden = false;
  const total = rows.length;

  const normalize = (value) => value.toLowerCase().replace(/\s+/g, ' ').trim();

  const rowIndex = rows.map((row) => ({
    row,
    haystack: normalize(`${row.dataset.search || ''} ${row.textContent || ''}`),
  }));

  function applyFilter() {
    const query = normalize(input.value);
    const terms = query ? query.split(' ').filter(Boolean) : [];
    let visible = 0;

    rowIndex.forEach(({ row, haystack }) => {
      const matches = terms.every((term) => haystack.includes(term));
      row.hidden = !matches;
      if (matches) visible += 1;
    });

    const hasQuery = terms.length > 0;
    empty.hidden = !(hasQuery && visible === 0);
    if (clearButton) clearButton.hidden = !hasQuery;
    count.textContent = hasQuery ? `找到 ${visible} 項教學` : `共 ${total} 項教學`;
  }

  input.addEventListener('input', applyFilter);

  input.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      input.value = '';
      applyFilter();
    }
  });

  if (clearButton) {
    clearButton.addEventListener('click', () => {
      input.value = '';
      applyFilter();
      input.focus();
    });
  }

  applyFilter();
}
