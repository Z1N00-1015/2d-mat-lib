# 개발 에이전트 지침 (Codex · Claude 공통)

## 프로젝트
- Beyond Silicon: 2D 물질, 결정학·분석법, 반도체 물리와 소자 응용의 연구 분야를 소개하는 정적 웹사이트.
- 사용자는 프로그래밍 초보자다. 변경 내용과 확인 방법을 쉬운 한국어로 설명한다.
- 장 페이지는 빌드 과정 없는 순수 HTML/CSS/JS다. 위키 문서만 `tools/build_wiki.py`(파이썬 표준 라이브러리만 사용)로 만든다. 외부 라이브러리는 `assets/vendor/`의 three.js와 Pretendard 웹폰트(CDN)뿐이다. 새 의존성을 함부로 추가하지 않는다.

## 구조
- `index.html`: 표지(전체 분야 목록). `assets/js/hub.js`가 `FIELDS`로 그린다.
- `assets/js/book-runtime.js`: 분야·페이지 목록 `FIELDS`, 상단 바·사이드바·절 목차·이전/다음 페이지·테마, 실험 모듈 지연 로딩(`MODULES`).
- `chapters/<분야 id>/<장 id>.html`: 장 페이지. `<body data-root="../../" data-field="…" data-chapter="…">`.
- `assets/css/book.css`: 디자인 시스템(SemiBook 계열). 색은 CSS 변수만 쓰고 라이트/다크를 모두 확인한다.
- `assets/js/<실험>.js`: 실험 모듈. `export function init(root)` 하나를 내보내고, 페이지의 `data-module="이름"` 요소가 화면 근처에 오면 실행된다.
- `wiki/*.md`: 위키 문서 원본(마크다운 + 맨 위 `---` 항목). 형식은 `wiki/README.md`. `python3 tools/build_wiki.py`가 `chapters/wiki/*.html`과 `data/wiki-index.json`을 만들며, 이 결과물은 커밋하지 않고(.gitignore) 배포 때 GitHub Actions가 다시 만든다.
- `chapters/news/`: 주간 소식. `index.html`(모음, `assets/js/news.js`가 `data/news.json`으로 그림)과 회차별 `YYYY-MM-DD.html`. 회차 페이지와 `data/news.json`은 손으로 고치지 말고 `tools/add_news.py`로 만든다.
- `data/papers.json`: 연구실 논문 DB(비공개 저장소 `lab-paper-library`의 `public_export.py`)가 만든 공개용 데이터. 직접 고치지 말고 다시 내보낸다. `data/paper-focus.json`은 논문별 핵심 소재를 정리하는 사이트 전용 수동 관리 파일이다.

## 작성 규칙
- 용어는 고체물리·반도체공학 분야의 표준 표기를 쓰고, 처음 나올 때 영문을 괄호로 병기한다. 새 용어는 `assets/js/glossary.js`에도 추가한다.
- 분야 페이지 형식: `chapter-head`(eyebrow·h1·lede·빈 `.meta`) → `h2`(`<span class="sec">1.1</span>`) 절 → `section.lab`(`LAB 장-번호`) → `.summary`.
- 새 장을 만들면 `FIELDS`의 해당 분야 `chapters`에 추가한다(표지·사이드바·이전/다음 장이 자동 생성됨).
- 새 실험 모듈을 만들면 `book-runtime.js`의 `MODULES`에 등록한다.
- 위키 문서: 모든 사실·수치에 `sources`를 달고, 사람이 원문과 대조한 문서만 `status: 검토됨`으로 바꾼다. 문서끼리는 `[[문서 제목]]`으로 잇는다. 새 용어를 `glossary.js`에 넣으면 같은 이름의 위키 문서도 만들어 둔다.
- 런타임 캐시 버전(`book-runtime.js?v=`)을 올릴 때는 모든 HTML과 `site-updates.js`·`hub.js`·`home-search.js`의 import 버전을 함께 바꾼다(다르면 모듈이 두 번 실행되어 사이드바가 겹친다).
- 시뮬레이션은 교육용 단순화 모델임을 본문이나 힌트에 밝힌다. 수치는 문헌 대표값을 쓰고 출처가 분명하지 않은 값을 만들지 않는다.
- 공개 사이트이므로 논문 원문 인용, 미공개 연구 데이터, 개인 정보, API 키를 넣지 않는다.

## 주간 소식(자동 게시)
- 매주 예약 작업(Claude)이 2D 물질 분야의 새 논문·학회·업계 소식을 정리해 보고서를 만들고, 별도의 ‘사이트 올리기’ 예약 작업이 그 보고서를 이 사이트의 한 회차로 추가한다. 공개 자료만 요약하고, 초록·기사 문장을 그대로 옮기지 않으며, 모든 항목에 원문 링크를 붙인다.
- 보고서 파일에서 바로 추가: 보고서 HTML 안의 `<!--NEWS-BODY-START-->` … `<!--NEWS-BODY-END-->` 구간이 아래 본문 조각 형식으로 쓰여 있으면 `python3 tools/add_news.py --date YYYY-MM-DD --html <보고서.html> --meta meta.json`으로 추가한다(구간이 없거나 다른 클래스가 섞여 있으면 도구가 멈춘다. 손으로 고쳐 넣지 않는다).
- 추가 방법: 본문 조각(`body.html`)과 `meta.json`(`summary` 3줄, `items` 다룬 항목 제목 전부, `tags` 8~18개)을 저장소 밖 임시 폴더에 만들고 `python3 tools/add_news.py --date YYYY-MM-DD --body body.html --meta meta.json`을 실행한다. 같은 날짜를 다시 실행하면 그 회차를 덮어쓴다.
- 본문 조각 형식(이 클래스만 쓴다. script·iframe·인라인 이벤트·외부 이미지 주소 금지):
  - `<section class="news-key"><h2>이번 주 핵심 3줄</h2><ol><li>…</li></ol></section>`
  - 절 제목은 `<h2>`(예: 주목할 논문 Top 3, 그 밖의 논문, 학회 소식, 업계·뉴스, 용어 한 줄 풀이). Top 3 절은 `<section class="news-top">`로 감싼다.
  - 항목 묶음 `<div class="news-items">` 안에 항목마다 `<article class="news-item">`: `<div class="news-meta">`(저널·날짜 `<span>`, 순위 `<span class="news-rank">Top 1</span>`, 표시 `<span class="news-tag pre">프리프린트 · 동료평가 전</span>`·`<span class="news-tag wire">배선 관련</span>`) → `<h3>` 제목 → `<p>` 요약 → `<p class="news-gloss">` 용어 풀이 → `<a class="news-link" href="…">` 원문.
  - 그림은 재사용이 허용된(CC BY 등) 것만 `<figure class="news-fig"><img src="data:…" alt="…"><figcaption>출처·라이선스</figcaption></figure>`로 넣는다. 아니면 `<div class="news-figlink">` 안에 그림 링크 `<p><a href="…">대표 피규어 보기</a></p>`, 그림 설명 `<p>`, `<p class="news-look">이 그림에서 볼 점: …</p>`을 넣는다.
  - 항목의 저널·날짜 줄은 `<p class="news-meta">`로 써도 되고, 원문 링크 줄은 `<p class="news-link">원문: <a …></p>`로 써도 된다. 절 안의 짧은 안내는 `<p class="news-note">`.
  - 실행 환경이나 작업 과정에 대한 말(내려받기 실패, 재실행 여부 등)은 본문에 쓰지 않는다.
  - 용어 풀이 `<dl class="news-terms">`, 맨 끝 확인 범위 메모 `<div class="news-foot"><p>…</p></div>`.
- 태그는 `data/news.json`에 이미 있는 표기를 다시 쓰고, 화학식은 아래첨자 없이 쓴다(WSe2, MoS2).
- 커밋 메시지는 `[claude] 주간 소식 YYYY-MM-DD 추가`. 이 정기 추가는 `HANDOFF.md`와 `data/changelog.json`에 기록하지 않는다(형식이나 도구를 바꿀 때만 기록).
- `add_news.py`의 `VERSION`은 다른 HTML의 `book-runtime.js?v=` 값과 같게 유지한다.

## 확인과 배포
- 확인: 저장소 폴더에서 `python3 tools/build_wiki.py`(위키를 바꿨거나 처음 받았을 때)와 `python3 -m http.server 8000` 후 http://localhost:8000 에서 바꾼 페이지를 열고, 브라우저 콘솔 오류가 없는지와 라이트/다크·모바일 폭을 확인한다.
- 배포: `main`에 푸시하면 GitHub Actions(`.github/workflows/deploy.yml`)가 `gh-pages` 브랜치로 자동 배포한다. `gh-pages`에 직접 푸시하지 않는다.

## Claude·Codex 협업 규칙
- 두 에이전트 모두 이 `AGENTS.md`를 공통 지침으로 따른다(`CLAUDE.md`는 이 파일을 불러오기만 한다).
- 작업 시작 전: `git pull`, `HANDOFF.md`의 최근 기록, `git status`, `git log --oneline -5`를 확인한다.
- 커밋 메시지 첫 줄 앞에 `[codex]` 또는 `[claude]`를 붙인다.
- 작업을 마치면 `HANDOFF.md` 맨 위에 날짜·에이전트·변경 내용·남은 일을 짧게 추가하고 커밋·푸시한다.
- 다른 에이전트가 커밋하지 않은 변경은 덮어쓰거나 되돌리지 말고 사용자에게 먼저 알린다.
- 같은 시간에 두 에이전트가 같은 파일을 고치지 않도록, 사용자가 한 번에 한 에이전트에게 작업을 맡긴다.
