// Beyond Silicon site runtime: field/page manifest, layout, theme, and lazy lab loading.
// To add a new field (분야): append an entry to FIELDS; chapter.dir can point to an existing page folder.

export const BRAND = { name: 'Beyond Silicon', sub: '2D 물질 연구 길라잡이' };
export const PAPER_LIBRARY_URL = 'https://lab-paper-library-z1n00-1015.onrender.com';

export const FIELDS = [
  {
    id: 'materials', n: 'I', title: '2차원 물질 소개', en: 'INTRODUCTION TO 2D MATERIALS',
    desc: '2D 물질의 세계와 결정 구조에서 출발해 밀러 지수, 밴드 구조와 밴드갭까지 이어서 살펴봅니다.',
    chapters: [
      { id: 'intro', n: '01', title: '2차원 물질의 세계', group: '개요',
        desc: '원자층 물질의 결합과 구조, 실리콘 이후의 연구가 주목받는 이유를 간단히 훑어봅니다.', labs: ['흑연에서 그래핀으로'] },
      { id: 'crystal', dir: 'crystallography', n: '02', title: '결정 구조와 격자', group: '개요',
        desc: '브라베 격자, 기저, 단위격자, 역격자와 브릴루앙 영역을 학습합니다.', labs: ['3D 결정 구조 뷰어', '2D 브라베 격자·역격자'] },
      { id: 'diffraction', dir: 'crystallography', n: '03', title: '결정면과 밀러 지수', group: '개요',
        desc: '결정면을 밀러 지수로 나타내고 면간 거리와 결정 방향의 관계를 살펴봅니다.', labs: ['밀러 지수'] },
      { id: 'bands', dir: 'semiconductor', n: '04', title: '반도체 물리와 밴드갭', group: '개요',
        desc: '에너지 밴드, 직접·간접 밴드갭, 2D 물질의 층수 효과와 광학 응답을 살펴봅니다.', labs: ['밴드갭과 빛', 'MoS₂ 층 수', '디랙 원뿔'] },
    ],
  },
  {
    id: 'synthesis', n: 'II', title: '2차원 물질 합성', en: 'SYNTHESIS OF 2D MATERIALS',
    desc: '기계적 박리와 CVD·MOCVD 같은 합성 경로부터 에피택시·하이포택시 기반 단결정 성장까지 소재를 만드는 방법을 살펴봅니다.',
    chapters: [
      { id: 'synthesis', dir: 'materials', n: '01', title: '합성 경로', group: '합성',
        desc: '하향식·상향식 경로, 기계적 박리, 분말 CVD와 MOCVD, 목표에 맞는 경로 선택을 살펴봅니다.', labs: ['기계적 박리', 'CVD 성장'] },
      { id: 'single-crystal-growth', dir: 'materials', n: '02', title: '단결정 성장', group: '합성',
        desc: '에피택시와 hypotaxy를 중심으로 결정 방위를 제어하는 박막 성장을 살펴봅니다.', labs: ['Hypotaxy'] },
    ],
  },
  {
    id: 'analysis', n: 'III', title: '2차원 물질 분석', en: 'CHARACTERIZATION OF 2D MATERIALS',
    desc: 'XRD·Raman·TEM·XPS·AFM 등 분석법이 결정 구조와 물성에 대해 알려 주는 정보를 살펴봅니다.',
    chapters: [
      { id: 'characterization', dir: 'crystallography', n: '01', title: '2D 물질 분석법', group: '분석법',
        desc: 'XRD·Raman·TEM·XPS·AFM의 측정 원리와 각 방법으로 확인할 수 있는 물성을 개괄합니다.', labs: [] },
      { id: 'xrd', dir: 'crystallography', n: '02', title: 'X선 회절(XRD)', group: '분석법',
        desc: '브래그 회절, 회절 피크와 분말 XRD 패턴을 통해 결정상·격자 정보를 분석합니다.', labs: ['브래그 반사', '분말 XRD'] },
      { id: 'raman', dir: 'crystallography', n: '03', title: '라만 분광법', group: '분석법',
        desc: '비탄성 광산란과 Raman shift를 이해하고 2D 물질의 진동 모드와 층수·변형률 단서를 해석합니다.', labs: ['층수·strain과 라만 피크'] },
      { id: 'tem', dir: 'crystallography', n: '04', title: '투과전자현미경(TEM)', group: '분석법',
        desc: 'TEM·STEM 영상과 전자 회절·분광으로 국소 구조, 결함과 원소 분포를 분석하는 방법을 살펴봅니다.', labs: ['TEM 모아레 분석'] },
      { id: 'xps', dir: 'crystallography', n: '05', title: 'X선 광전자분광법(XPS)', group: '분석법',
        desc: '광전자 결합 에너지로 표면 원소 조성과 화학 상태를 분석하고 스펙트럼 해석의 주의점을 익힙니다.', labs: [] },
      { id: 'afm', dir: 'crystallography', n: '06', title: '원자힘현미경(AFM)', group: '분석법',
        desc: '탐침과 표면 사이의 힘으로 높이·거칠기를 측정하고 2D 플레이크 두께를 해석합니다.', labs: [] },
    ],
  },
  {
    id: 'applications', n: 'IV', title: '2차원 물질 응용', en: 'PROPERTIES & DEVICE APPLICATIONS',
    desc: '강유전·자성·모아레 같은 기능성부터 2D FET와 차세대 칩 집적까지, 반데르발스 물질의 응용 가능성을 살펴봅니다.',
    chapters: [
      { id: 'ferroelectric', dir: 'materials', n: '01', title: '2D 강유전성', group: '다양한 기능성',
        desc: '면내·면외 분극과 층간 sliding 강유전성의 원리, 대표 소재와 측정·소자 응용을 살펴봅니다.', labs: [] },
      { id: 'ferromagnetism', dir: 'materials', n: '02', title: '2D 자성', group: '다양한 기능성',
        desc: '강자성과 반강자성의 원리, 대표 반데르발스 자성체, 스핀 수송과 소자 응용을 살펴봅니다.', labs: [] },
      { id: 'moire', dir: 'materials', n: '03', title: '이종구조와 모아레 연구', group: '다양한 기능성',
        desc: '반데르발스 이종구조, 비틀림 각도, 모아레 초격자와 트위스트로닉스를 살펴봅니다.', labs: ['모아레 주기', 'atomic reconstruction'] },
      { id: 'materials', dir: 'semiconductor', n: '04', title: '2D 반도체와 FET', group: '반도체 소자 응용',
        desc: '원자층 채널이 트랜지스터 축소에 주는 이점과 실제 구현을 가로막는 재료·접촉·측정 과제를 살펴봅니다.', labs: ['물질 라인업'] },
      { id: 'devices', dir: 'semiconductor', n: '05', title: '차세대 전자소자', group: '반도체 소자 응용',
        desc: '메모리·광전자·터널 소자와 FeS-FET 등, 채널과 적층 구조를 바꾸어 기능을 확장하는 연구를 살펴봅니다.', labs: [] },
      { id: 'next-semiconductors', dir: 'semiconductor', n: '06', title: '차세대 반도체 공정', group: '반도체 소자 응용',
        desc: '2D 소재를 칩 배선·dielectric·저온 집적 소자에 활용하려는 방향과 제조 과제를 소개합니다.', labs: [] },
    ],
  },
  {
    id: 'tools', n: 'V', title: '도구', en: 'TOOLS',
    desc: '논문 데이터와 주요 용어를 살펴보고 연구실 논문 분석실로 이동합니다.',
    chapters: [
      { id: 'papers', n: '01', title: '논문 데이터', group: '연구 자료',
        desc: '논문 라이브러리에 저장된 논문을 검색합니다.', labs: ['논문 검색'] },
      { id: 'glossary', n: '02', title: '용어 사전', group: '참고 도구',
        desc: '2D 물질과 반도체 분야의 핵심 용어를 표준 표기와 영문으로 찾아봅니다.', labs: [] },
      { id: 'changelog', n: '03', title: '변경 이력', group: '참고 도구',
        desc: '페이지별 최근 수정 내용과 새로 연결된 DOI를 확인합니다.', labs: [] },
      { id: 'benchmarks', n: '04', title: '소자·합성 벤치마크', group: '참고 도구',
        desc: '문헌에 보고된 2D 소재 소자 성능과 합성 조건을 출처와 함께 비교합니다.', labs: [] },
      { id: 'moire-simulator', n: '05', title: '삼중층 모아레 시뮬레이터', group: '시뮬레이터',
        desc: '세 층의 물질과 비틀림 각을 바꾸며 모아레 주기·실공간 구조·SAED 패턴을 계산합니다.', labs: ['삼중층 모아레와 SAED'] },
    ],
    links: [{ title: '논문 분석실 · 로그인', url: PAPER_LIBRARY_URL }],
  },
  {
    id: 'wiki', n: 'VI', title: '위키', en: 'WIKI',
    desc: '개념·물질·공정·분석법을 문서 하나에 하나씩 정리하고 서로 연결한 위키입니다.',
    chapters: [
      { id: 'index', dir: 'wiki', n: '00', title: '전체 문서', group: '위키',
        desc: '분류별 문서 목록과 검색, 아직 없는 문서를 확인합니다.', labs: [] },
    ],
  },
  {
    id: 'news', n: 'VII', title: '주간 소식', en: 'WEEKLY DIGEST',
    desc: '2D 물질 분야의 새 논문·학회 발표·업계 소식을 매주 정리합니다.',
    chapters: [
      { id: 'index', n: '00', title: '주간 소식 모음', group: '소식',
        desc: '회차별 핵심 요약과 다룬 항목을 주제어로 찾아봅니다.', labs: [] },
    ],
  },
];

const MODULES = {
  hero: './hero.js', stack: './stack.js', tunneling: './tunneling.js', fet: './fet.js',
  crystal: './crystal.js?v=20261020i', lattice2d: './lattice2d.js?v=20261020i', miller: './miller.js?v=20261020i', bragg: './bragg.js',
  xrd: './xrd.js?v=20261020i', moire: './moire.js?v=20261020l', 'moire-reconstruction': './moire-reconstruction.js?v=20261020s', spectrum: './spectrum.js?v=20261023-remove-wbg',
  mos2: './mos2.js', bands: './bands.js', exfo: './exfo.js', cvd: './cvd.js',
  glossary: './glossary.js?v=20261030-terms', refs: './papers.js?v=20261025-review-curation', papersearch: './papers.js?v=20261025-review-curation',
  raman: './raman.js?v=20261020i', 'tem-moire': './tem-moire.js?v=20261023-overlap-controls',
  hypotaxy: './hypotaxy.js?v=20261020h', 'home-lineup': './home-materials.js?v=20261025-card-links',
  lineup: './lineup.js?v=20261023-2d-only', 'wiki-index': './wiki-index.js?v=20261027-wiki',
  'news-index': './news.js?v=20261212-news',
};

const LOGO = '<svg class="brand-logo" viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="bslg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a6cf0"/><stop offset="1" stop-color="#1fb3a3"/></linearGradient></defs><rect x="2" y="2" width="28" height="28" rx="8" fill="url(#bslg)"/><g fill="none" stroke="#fff" stroke-width="1.6" stroke-opacity=".9"><path d="M16 7.5l7.4 4.25v8.5L16 24.5l-7.4-4.25v-8.5z"/></g><circle cx="16" cy="16" r="2.6" fill="#fff"/></svg>';
const ICONS = {
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>',
};

export const store = {
  get(k, d) { try { const v = localStorage.getItem('beyondsi:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('beyondsi:' + k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } },
};

// ---------- theme (applied before layout to avoid a flash) ----------
const savedTheme = store.get('theme', null);
if (savedTheme) document.documentElement.setAttribute('data-theme', savedTheme);
export function isDark() {
  const t = document.documentElement.getAttribute('data-theme');
  if (t) return t === 'dark';
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export const chapterUrl = (root, field, ch) => `${root}chapters/${ch.dir || field.id}/${ch.id}.html`;

function buildLayout() {
  const body = document.body;
  const root = body.dataset.root || './';
  const fieldId = body.dataset.field || null;
  const current = body.dataset.chapter || 'home';
  const field = FIELDS.find(f => f.id === fieldId);

  const top = document.createElement('header');
  top.className = 'topbar';
  top.innerHTML = `
    <button class="icon-btn menu-btn" aria-label="목차 열기">${ICONS.menu}</button>
    <a class="brand" href="${root}index.html">${LOGO}<span>${BRAND.name}</span><small>${field ? field.title : BRAND.sub}</small></a>
    <div class="spacer"></div>
    <div class="site-search" role="search">${ICONS.search}<input type="search" placeholder="위키·장 검색" aria-label="사이트 검색 (단축키 /)" autocomplete="off"><kbd>/</kbd><div class="site-search-results" role="listbox" hidden></div></div>
    <button class="icon-btn search-btn" aria-label="검색 열기">${ICONS.search}</button>
    <button class="icon-btn theme-btn" aria-label="테마 전환"></button>`;
  body.prepend(top);
  import('./site-search.js?v=20261030-terms').then(m => m.init({ top, root, fields: FIELDS, chapterUrl })).catch(() => {});
  const bar = document.createElement('div');
  bar.className = 'progress-bar';
  body.prepend(bar);

  // Keep the current field open on chapter pages; other fields start collapsed.
  const side = document.createElement('nav');
  side.className = 'sidebar';
  side.setAttribute('aria-label', '목차');
  let html = `<a class="nav-item ${current === 'home' ? 'active' : ''}" href="${root}index.html"><span class="num">⌂</span>표지 · 전체 분야</a>`;
  const fields = FIELDS;
  for (const f of fields) {
    let content = '';
    if (f.external) {
      content += `<a class="nav-item" href="${f.external}" target="_blank" rel="noopener"><span class="num">↗</span><span>SemiBook 열기</span></a>`;
    } else {
      let lastGroup = '';
      for (const c of f.chapters) {
        if (c.group && c.group !== lastGroup) { content += `<div class="nav-group" style="padding-top:8px;font-size:11px">${c.group}</div>`; lastGroup = c.group; }
        const isCurrent = f.id === fieldId && c.id === current;
        content += `<a class="nav-item ${isCurrent ? 'active' : ''}" href="${chapterUrl(root, f, c)}"><span class="num">${c.n}</span><span>${c.title}</span></a>`;
        if (isCurrent) content += '<div class="sub" id="subtoc"></div>';
      }
      for (const link of f.links || []) {
        content += `<a class="nav-item" href="${link.url}" target="_blank" rel="noopener"><span class="num">↗</span><span>${link.title}</span></a>`;
      }
    }
    const sectionId = `nav-field-${f.id}`;
    const isCurrentField = f.id === fieldId;
    html += `<button class="nav-field-toggle${isCurrentField ? ' is-current' : ''}" type="button" aria-expanded="${isCurrentField}" aria-controls="${sectionId}"><span>${f.n}. ${f.title}</span><span class="chevron" aria-hidden="true">⌄</span></button><div class="nav-field-content" id="${sectionId}"${isCurrentField ? '' : ' hidden'}>${content}</div>`;
  }
  side.innerHTML = html;
  body.insertBefore(side, top.nextSibling);
  side.querySelectorAll('.nav-field-toggle').forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      document.getElementById(toggle.getAttribute('aria-controls')).hidden = expanded;
    });
  });
  const scrim = document.createElement('div');
  scrim.className = 'scrim';
  body.appendChild(scrim);
  top.querySelector('.menu-btn').addEventListener('click', () => body.classList.toggle('nav-open'));
  scrim.addEventListener('click', () => body.classList.remove('nav-open'));

  const tb = top.querySelector('.theme-btn');
  const paintTB = () => { tb.innerHTML = isDark() ? ICONS.sun : ICONS.moon; };
  paintTB();
  tb.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    store.set('theme', next);
    paintTB();
  });

  // Keep the chapter meta row only for pages with interactive labs.
  const ch = field && field.chapters.find(c => c.id === current);
  const meta = document.querySelector('.chapter-head .meta');
  if (ch && meta && !meta.children.length) {
    meta.innerHTML = ch.labs.length ? `<span class="chip">🧪 인터랙티브 ${ch.labs.length}개</span>` : '';
  }
  loadPageReviewMeta(root, field, ch, meta);

  // in-page section TOC
  const sub = document.getElementById('subtoc');
  const heads = [...document.querySelectorAll('.article h2')];
  if (sub && heads.length) {
    heads.forEach((h, i) => {
      if (!h.id) h.id = 's' + (i + 1);
      const a = document.createElement('a');
      a.href = '#' + h.id;
      const c = h.cloneNode(true); c.querySelector('.sec')?.remove();
      a.textContent = c.textContent.trim();
      a.addEventListener('click', () => body.classList.remove('nav-open'));
      sub.appendChild(a);
    });
    const links = [...sub.querySelectorAll('a')];
    const spy = () => {
      let idx = 0;
      heads.forEach((h, i) => { if (h.getBoundingClientRect().top < 140) idx = i; });
      links.forEach((l, i) => l.classList.toggle('on', i === idx));
    };
    addEventListener('scroll', spy, { passive: true });
    spy();
  }

  const prog = () => {
    const h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    bar.style.width = (max > 0 ? h.scrollTop / max * 100 : 0) + '%';
  };
  addEventListener('scroll', prog, { passive: true });
  prog();

  // footer
  const art = document.querySelector('.article');
  if (art) {
    const f = document.createElement('footer');
    f.className = 'site-foot';
    const accessed = new Date();
    const accessDate = `${accessed.getFullYear()}-${String(accessed.getMonth() + 1).padStart(2, '0')}-${String(accessed.getDate()).padStart(2, '0')}`;
    f.innerHTML = `<p><strong>Author:</strong> [Author name]</p><details class="site-citation"><summary>How to cite</summary><p>Beyond Silicon: A Live &amp; Interactive Review of 2D Materials. <a data-citation-url></a> (accessed <time datetime="${accessDate}">${accessDate}</time>).</p></details><p class="footer-note">시뮬레이션은 교육용 단순화 모델이며, 수치는 문헌의 대표값입니다.</p>`;
    const citeUrl = f.querySelector('[data-citation-url]');
    citeUrl.href = `${location.origin}${location.pathname}`;
    citeUrl.textContent = citeUrl.href;
    art.appendChild(f);
  }
}

async function loadPageReviewMeta(root, field, chapter, meta) {
  if (!field || !chapter || !meta) return;
  try {
    const response = await fetch(`${root}data/pages.json`);
    if (!response.ok) throw new Error(`pages.json: ${response.status}`);
    const { pages = [] } = await response.json();
    const path = `chapters/${chapter.dir || field.id}/${chapter.id}.html`;
    const page = pages.find(item => item.path === path);
    if (!page || meta.querySelector('.page-review-meta')) return;
    const status = document.createElement('span');
    status.className = 'page-review-meta';
    status.textContent = `Last reviewed: ${page.last_reviewed} · ${page.level}`;
    meta.prepend(status);
  } catch (error) {
    console.warn('[page metadata]', error);
  }
}

// ---------- lazy-load interactive labs as they approach the viewport ----------
function loadModules() {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      io.unobserve(e.target);
      const path = MODULES[e.target.dataset.module];
      if (path) import(path).then(m => m.init(e.target)).catch(err => console.error(`[${e.target.dataset.module}]`, err));
    }
  }, { rootMargin: '600px 0px' });
  document.querySelectorAll('[data-module]').forEach(el => io.observe(el));
}

// 다른 모듈이 버전 문자열이 다른 주소(?v=...)로 이 파일을 import하면 모듈이 두 번 실행될 수 있다.
// 그때 사이드바·상단 바가 겹쳐 생기지 않도록 화면 구성은 한 번만 한다.
if (!window.__bookRuntimeReady) {
  window.__bookRuntimeReady = true;
  buildLayout();
  loadModules();
  // 장 본문의 용어에 위키 문서 링크를 붙인다(위키·도구 페이지와 표지는 제외).
  const field = document.body.dataset.field;
  if (field && !['wiki', 'tools'].includes(field)) {
    import('./wiki-autolink.js?v=20261028-autolink').then(m => m.init(document.body.dataset.root || './')).catch(() => {});
  }
}
