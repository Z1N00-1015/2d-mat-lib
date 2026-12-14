#!/usr/bin/env python3
"""주간 소식 한 회차를 사이트에 추가한다(파이썬 표준 라이브러리만 사용).

사용법:
  python3 tools/add_news.py --date 2026-12-12 --body body.html --meta meta.json
  python3 tools/add_news.py --date 2026-12-12 --html report.html --meta meta.json

- body.html: 회차 본문 조각(<h2>, <article class="news-item"> 등. 형식은 AGENTS.md의 '주간 소식' 절).
- report.html(--html): 완성된 보고서 HTML. <!--NEWS-BODY-START--> 와 <!--NEWS-BODY-END--> 사이를 본문 조각으로 쓴다.
- meta.json: {"summary": ["핵심 1", "핵심 2", "핵심 3"], "items": ["다룬 항목 제목", ...], "tags": ["WSe2", ...]}

하는 일:
  1) chapters/news/<날짜>.html 을 만든다(같은 날짜가 있으면 덮어쓴다).
  2) data/news.json 의 목록에 그 회차를 넣고 날짜 역순으로 정렬한다.
"""
import argparse
import html
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VERSION = "20261212-news"  # book.css·book-runtime.js 캐시 버전. 다른 HTML과 같은 값으로 맞춘다.

PAGE = """<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · 주간 소식 · Beyond Silicon</title>
<meta name="description" content="{description}">
<link rel="icon" href="../../assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="../../assets/css/book.css?v={version}">
<script type="importmap">{{ "imports": {{ "three": "../../assets/vendor/three.module.min.js", "three/addons/OrbitControls.js": "../../assets/vendor/OrbitControls.js" }} }}</script>
<script type="module" src="../../assets/js/book-runtime.js?v={version}"></script>
</head>
<body data-root="../../" data-field="news" data-chapter="index">
<main class="main">
  <article class="article news-issue">
    <header class="chapter-head">
      <div class="eyebrow">WEEKLY DIGEST · {date}</div>
      <h1>{title}</h1>
      <p class="lede">공개된 논문·학회 프로그램·보도자료를 AI가 수집해 요약한 주간 정리입니다. 수치와 해석은 원문 링크에서 확인하세요.</p>
      <div class="meta"><a class="chip" href="./index.html">← 주간 소식 모음</a></div>
    </header>
{body}
  </article>
</main>
</body>
</html>
"""


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--date", required=True, help="YYYY-MM-DD")
    ap.add_argument("--body", help="본문 조각 HTML 파일")
    ap.add_argument("--html", help="본문 구간 표시(NEWS-BODY-START/END)가 들어 있는 완성된 보고서 HTML 파일")
    ap.add_argument("--meta", required=True, help="요약·항목·태그 JSON 파일")
    args = ap.parse_args()

    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", args.date):
        sys.exit("날짜는 YYYY-MM-DD 형식이어야 합니다.")
    if bool(args.body) == bool(args.html):
        sys.exit("--body 와 --html 중 하나만 지정합니다.")
    if args.html:
        report = Path(args.html).read_text(encoding="utf-8")
        found = re.search(r"<!--NEWS-BODY-START-->(.*?)<!--NEWS-BODY-END-->", report, re.S)
        if not found:
            sys.exit("보고서에 <!--NEWS-BODY-START--> … <!--NEWS-BODY-END--> 구간이 없습니다.")
        body = found.group(1).strip()
        other = sorted(set(re.findall(r'class="((?!news-)[^"]*)"', body)))
        if other:
            sys.exit("본문 구간에 news- 로 시작하지 않는 클래스가 있습니다: " + ", ".join(other[:8]))
        if re.search(r"<img[^>]+src=[\"'](?!data:)", body, re.I):
            sys.exit("본문 구간의 그림은 data: 주소만 쓸 수 있습니다.")
    else:
        body = Path(args.body).read_text(encoding="utf-8").strip()
    if re.search(r"<\s*(script|iframe|html|body|head)\b", body, re.I):
        sys.exit("본문 조각에는 script·iframe·html·body·head 태그를 넣지 않습니다.")
    meta = json.loads(Path(args.meta).read_text(encoding="utf-8"))
    summary = [str(s).strip() for s in meta.get("summary", []) if str(s).strip()]
    items = [str(s).strip() for s in meta.get("items", []) if str(s).strip()]
    tags = [str(s).strip() for s in meta.get("tags", []) if str(s).strip()]
    if not summary or not items:
        sys.exit("meta.json에 summary와 items가 있어야 합니다.")

    title = f"2차원물질 주간 소식 {args.date}"
    page = PAGE.format(title=html.escape(title), date=args.date, version=VERSION,
                       description=html.escape(" ".join(summary))[:300], body=body)
    out = ROOT / "chapters" / "news" / f"{args.date}.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(page, encoding="utf-8")

    index_path = ROOT / "data" / "news.json"
    data = json.loads(index_path.read_text(encoding="utf-8")) if index_path.exists() else {"issues": []}
    issues = [i for i in data.get("issues", []) if i.get("date") != args.date]
    issues.append({"date": args.date, "title": title, "url": f"chapters/news/{args.date}.html",
                   "summary": summary, "items": items, "tags": tags})
    issues.sort(key=lambda i: i["date"], reverse=True)
    index_path.write_text(json.dumps({"issues": issues}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"추가함: {out.relative_to(ROOT)} · 전체 {len(issues)}회차")


if __name__ == "__main__":
    main()
