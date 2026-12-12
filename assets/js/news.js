// 주간 소식 모음: data/news.json의 회차 목록을 카드로 그리고, 검색어·태그로 거른다.
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// 검색할 때 대소문자와 아래첨자 숫자(WSe₂ ↔ WSe2)를 구분하지 않는다.
const norm = (s) => String(s ?? '').toLowerCase().replace(/\s+/g, ' ').replace(/[₀-₉]/g, c => String(c.charCodeAt(0) - 8320));

export async function init(root) {
  const base = document.body.dataset.root || './';
  root.innerHTML = `
    <div class="news-finder">
      <input type="search" class="news-search" placeholder="예: WSe2, 접촉 저항, 강유전" aria-label="주간 소식 검색" autocomplete="off">
      <button type="button" class="btn news-clear">지우기</button>
    </div>
    <p class="news-count" aria-live="polite"></p>
    <div class="news-list"></div>
    <p class="news-none" hidden>맞는 회차가 없습니다. 다른 단어로 찾아보세요.</p>`;
  const input = root.querySelector('.news-search');
  const list = root.querySelector('.news-list');
  const count = root.querySelector('.news-count');
  const none = root.querySelector('.news-none');

  let issues = [];
  try {
    const response = await fetch(`${base}data/news.json`);
    if (!response.ok) throw new Error(`news.json: ${response.status}`);
    issues = (await response.json()).issues || [];
  } catch (error) {
    count.textContent = '주간 소식 목록을 불러오지 못했습니다.';
    console.warn('[news]', error);
    return;
  }

  list.innerHTML = issues.map((issue, i) => `
    <article class="news-card" data-i="${i}">
      <div class="news-card-date"><time datetime="${esc(issue.date)}">${esc(issue.date)}</time></div>
      <h3><a href="${esc(base + issue.url)}">${esc(issue.title)}</a></h3>
      <ol class="news-card-sum">${(issue.summary || []).map(s => `<li>${esc(s)}</li>`).join('')}</ol>
      <details><summary>다룬 항목 ${(issue.items || []).length}건</summary><ul>${(issue.items || []).map(s => `<li>${esc(s)}</li>`).join('')}</ul></details>
      <p class="news-card-tags">${(issue.tags || []).map(t => `<button type="button" class="news-chip">${esc(t)}</button>`).join('')}</p>
    </article>`).join('');
  const cards = [...list.querySelectorAll('.news-card')];
  const texts = issues.map(issue => norm([issue.date, issue.title, ...(issue.summary || []), ...(issue.items || []), ...(issue.tags || [])].join(' ')));

  const apply = () => {
    const words = norm(input.value.trim()).split(' ').filter(Boolean);
    let shown = 0;
    cards.forEach((card, i) => {
      const ok = words.every(w => texts[i].includes(w));
      card.hidden = !ok;
      if (ok) shown += 1;
      card.querySelector('details').open = ok && words.length > 0;
    });
    none.hidden = shown > 0;
    count.textContent = words.length ? `전체 ${issues.length}건 중 ${shown}건` : `전체 ${issues.length}건`;
  };
  input.addEventListener('input', apply);
  root.querySelector('.news-clear').addEventListener('click', () => { input.value = ''; apply(); input.focus(); });
  list.addEventListener('click', (event) => {
    const chip = event.target.closest('.news-chip');
    if (!chip) return;
    input.value = norm(input.value.trim()) === norm(chip.textContent) ? '' : chip.textContent;
    apply();
    input.scrollIntoView({ block: 'center' });
  });
  apply();
}
