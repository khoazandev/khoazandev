#!/usr/bin/env python3
"""Refresh profile/stats.svg and profile/top-langs.svg via GitHub REST API.

Used as a safe fallback in .github/workflows/readme-stats.yml whenever
github-readme-stats-action fails (e.g. GraphQL rejections under GITHUB_TOKEN
without a personal access token), or directly with --force.
"""

from __future__ import annotations

import argparse
import html
import json
import math
import os
import pathlib
import re
import sys
import urllib.error
import urllib.parse
import urllib.request

USERNAME = "khoazandev"
EXCLUDED_LANGS = {
    "MDX",
    "HTML",
    "CSS",
    "Batchfile",
    "Dockerfile",
    "Just",
    "Nix",
    "Perl",
}
LANG_COLORS = {
    "Rust": "#dea584",
    "TypeScript": "#3178c6",
    "JavaScript": "#f1e05a",
    "Python": "#3572A5",
    "Go": "#00ADD8",
    "Java": "#b07219",
    "PHP": "#4F5D95",
    "PowerShell": "#012456",
    "Shell": "#89e051",
    "C#": "#178600",
    "C++": "#f34b7d",
    "C": "#555555",
}
UNSAFE_SVG_RE = re.compile(
    r"Something went wrong|Resource not accessible|<script|onload=|javascript:|<foreignObject|\bon[a-z]+\s*=",
    re.IGNORECASE,
)


def is_valid_card(path: pathlib.Path) -> bool:
    if not path.is_file() or path.is_symlink():
        return False
    text = path.read_text(encoding="utf-8", errors="ignore")
    if not text.strip() or "<svg" not in text.lower():
        return False
    return UNSAFE_SVG_RE.search(text) is None


def github_get_json(url: str, token: str | None) -> object:
    headers = {
        "Accept": "application/vnd.github+json",
        "User-Agent": "khoazandev-readme-stats-refresh",
        "X-GitHub-Api-Version": "2022-11-28",
    }
    if token:
        headers["Authorization"] = f"Bearer {token}"
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=20) as resp:
        return json.loads(resp.read().decode("utf-8"))


def parse_existing_stat(svg_text: str, test_id: str, default: int = 0) -> int:
    match = re.search(
        rf'data-testid="{re.escape(test_id)}"[^>]*>\s*([0-9,]+)\s*<',
        svg_text,
    )
    if not match:
        return default
    return int(match.group(1).replace(",", ""))


def safe_search_count(endpoint: str, token: str | None, fallback: int) -> int:
    try:
        data = github_get_json(endpoint, token)
        if isinstance(data, dict) and isinstance(data.get("total_count"), int):
            return int(data["total_count"])
    except (urllib.error.URLError, TimeoutError, json.JSONDecodeError, ValueError):
        pass
    return fallback


def fetch_repos(token: str | None) -> list[dict]:
    url = (
        f"https://api.github.com/users/{urllib.parse.quote(USERNAME)}/repos"
        "?per_page=100&type=owner&sort=updated"
    )
    data = github_get_json(url, token)
    if not isinstance(data, list):
        return []
    return [r for r in data if isinstance(r, dict) and not r.get("fork")]


def render_stats_svg(
    stars: int, commits: int, prs: int, issues: int, repos: int
) -> str:
    title = html.escape("Khoa's GitHub Stats", quote=True)
    desc = html.escape(
        f"Total Stars Earned: {stars}, Total Commits: {commits}, "
        f"Total PRs: {prs}, Total Issues: {issues}, Public Repos: {repos}",
        quote=True,
    )
    return f"""<svg
  width="304"
  height="195"
  viewBox="0 0 304 195"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
  role="img"
  aria-labelledby="descId"
>
  <title id="titleId">{title}</title>
  <desc id="descId">{desc}</desc>
  <style>
    .header {{
      font: 600 18px 'Segoe UI', Ubuntu, Sans-Serif;
      fill: #006AFF;
      animation: fadeInAnimation 0.8s ease-in-out forwards;
    }}
    @supports(-moz-appearance: auto) {{
      .header {{ font-size: 15.5px; }}
    }}
    .stat {{
      font: 600 14px 'Segoe UI', Ubuntu, "Helvetica Neue", Sans-Serif;
      fill: #417E87;
    }}
    @supports(-moz-appearance: auto) {{
      .stat {{ font-size: 12px; }}
    }}
    .stagger {{
      opacity: 0;
      animation: fadeInAnimation 0.3s ease-in-out forwards;
    }}
    .bold {{ font-weight: 700 }}
    .icon {{
      fill: #0579C3;
      display: block;
    }}
    @keyframes fadeInAnimation {{
      from {{ opacity: 0; }}
      to {{ opacity: 1; }}
    }}
  </style>

  <rect
    data-testid="card-bg"
    x="0.5"
    y="0.5"
    rx="4.5"
    height="99%"
    stroke="#e4e2e2"
    width="303"
    fill="#ffffff00"
    stroke-opacity="0"
  />

  <g data-testid="card-title" transform="translate(25, 35)">
    <g transform="translate(0, 0)">
      <text x="0" y="0" class="header" data-testid="header">{title}</text>
    </g>
  </g>

  <g data-testid="main-card-body" transform="translate(0, 55)">
    <svg x="0" y="0">
      <g transform="translate(0, 0)">
        <g class="stagger" style="animation-delay: 450ms" transform="translate(25, 0)">
          <svg data-testid="icon" class="icon" viewBox="0 0 16 16" version="1.1" width="16" height="16">
            <path fill-rule="evenodd" d="M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.75.75 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.818 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25zm0 2.445L6.615 5.5a.75.75 0 01-.564.41l-3.097.45 2.24 2.184a.75.75 0 01.216.664l-.528 3.084 2.769-1.456a.75.75 0 01.698 0l2.77 1.456-.53-3.084a.75.75 0 01.216-.664l2.24-2.183-3.096-.45a.75.75 0 01-.564-.41L8 2.694v.001z"/>
          </svg>
          <text class="stat bold" x="25" y="12.5">Total Stars Earned:</text>
          <text class="stat bold" x="219.01" y="12.5" data-testid="stars">{stars}</text>
        </g>
      </g>
      <g transform="translate(0, 25)">
        <g class="stagger" style="animation-delay: 600ms" transform="translate(25, 0)">
          <svg data-testid="icon" class="icon" viewBox="0 0 16 16" version="1.1" width="16" height="16">
            <path fill-rule="evenodd" d="M1.643 3.143L.427 1.927A.25.25 0 000 2.104V5.75c0 .138.112.25.25.25h3.646a.25.25 0 00.177-.427L2.715 4.215a6.5 6.5 0 11-1.18 4.458.75.75 0 10-1.493.154 8.001 8.001 0 101.6-5.684zM7.75 4a.75.75 0 01.75.75v2.992l2.028.812a.75.75 0 01-.557 1.392l-2.5-1A.75.75 0 017 8.25v-3.5A.75.75 0 017.75 4z"/>
          </svg>
          <text class="stat bold" x="25" y="12.5">Total Commits:</text>
          <text class="stat bold" x="219.01" y="12.5" data-testid="commits">{commits}</text>
        </g>
      </g>
      <g transform="translate(0, 50)">
        <g class="stagger" style="animation-delay: 750ms" transform="translate(25, 0)">
          <svg data-testid="icon" class="icon" viewBox="0 0 16 16" version="1.1" width="16" height="16">
            <path fill-rule="evenodd" d="M7.177 3.073L9.573.677A.25.25 0 0110 .854v4.792a.25.25 0 01-.427.177L7.177 3.427a.25.25 0 010-.354zM3.75 2.5a.75.75 0 100 1.5.75.75 0 000-1.5zm-2.25.75a2.25 2.25 0 113 2.122v5.256a2.251 2.251 0 11-1.5 0V5.372A2.25 2.25 0 011.5 3.25zM11 2.5h-1V4h1a1 1 0 011 1v5.628a2.251 2.251 0 101.5 0V5A2.5 2.5 0 0011 2.5zm1 10.25a.75.75 0 111.5 0 .75.75 0 01-1.5 0zM3.75 12a.75.75 0 100 1.5.75.75 0 000-1.5z"/>
          </svg>
          <text class="stat bold" x="25" y="12.5">Total PRs:</text>
          <text class="stat bold" x="219.01" y="12.5" data-testid="prs">{prs}</text>
        </g>
      </g>
      <g transform="translate(0, 75)">
        <g class="stagger" style="animation-delay: 900ms" transform="translate(25, 0)">
          <svg data-testid="icon" class="icon" viewBox="0 0 16 16" version="1.1" width="16" height="16">
            <path fill-rule="evenodd" d="M8 1.5a6.5 6.5 0 100 13 6.5 6.5 0 000-13zM0 8a8 8 0 1116 0A8 8 0 010 8zm9 3a1 1 0 11-2 0 1 1 0 012 0zm-.25-6.25a.75.75 0 00-1.5 0v3.5a.75.75 0 001.5 0v-3.5z"/>
          </svg>
          <text class="stat bold" x="25" y="12.5">Total Issues:</text>
          <text class="stat bold" x="219.01" y="12.5" data-testid="issues">{issues}</text>
        </g>
      </g>
      <g transform="translate(0, 100)">
        <g class="stagger" style="animation-delay: 1050ms" transform="translate(25, 0)">
          <svg data-testid="icon" class="icon" viewBox="0 0 16 16" version="1.1" width="16" height="16">
            <path fill-rule="evenodd" d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 110-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1V9h-8c-.356 0-.694.074-1 .208V2.5a1 1 0 011-1h8zM5 12.25v3.25a.25.25 0 00.4.2l1.45-1.087a.25.25 0 01.3 0L8.6 15.7a.25.25 0 00.4-.2v-3.25a.25.25 0 00-.25-.25h-3.5a.25.25 0 00-.25.25z"/>
          </svg>
          <text class="stat bold" x="25" y="12.5">Public Repositories:</text>
          <text class="stat bold" x="219.01" y="12.5" data-testid="repos">{repos}</text>
        </g>
      </g>
    </svg>
  </g>
</svg>
"""


def render_top_langs_svg(items: list[tuple[str, float, str]]) -> str:
    total_bar = 250.0
    rects: list[str] = []
    offset = 0.0
    for idx, (_name, pct, color) in enumerate(items):
        if idx == len(items) - 1:
            width = max(0.0, total_bar - offset)
        else:
            width = round((pct / 100.0) * total_bar, 2)
        rects.append(
            f'      <rect mask="url(#rect-mask)" data-testid="lang-progress" '
            f'x="{offset:.2f}" y="0" width="{width:.2f}" height="8" fill="{html.escape(color, quote=True)}" />'
        )
        offset += width

    left_col = items[:3]
    right_col = items[3:6]

    def render_col(col: list[tuple[str, float, str]], tx: int) -> str:
        parts = [f'      <g transform="translate({tx}, 0)">']
        for row_idx, (name, pct, color) in enumerate(col):
            ty = row_idx * 25
            delay = 450 + row_idx * 150
            parts.append(
                f'        <g transform="translate(0, {ty})">\n'
                f'          <g class="stagger" style="animation-delay: {delay}ms">\n'
                f'            <circle cx="5" cy="6" r="5" fill="{html.escape(color, quote=True)}" />\n'
                f'            <text data-testid="lang-name" x="15" y="10" class="lang-name">'
                f"{html.escape(name)} {pct:.2f}%</text>\n"
                f"          </g>\n"
                f"        </g>"
            )
        parts.append("      </g>")
        return "\n".join(parts)

    desc = html.escape(
        ", ".join(f"{name} {pct:.2f}%" for name, pct, _ in items),
        quote=True,
    )
    rects_markup = "\n".join(rects)
    cols_markup = "\n".join(
        [render_col(left_col, 0), render_col(right_col, 150)]
    )

    return f"""<svg
  width="300"
  height="165"
  viewBox="0 0 300 165"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
  role="img"
  aria-labelledby="descId"
>
  <title id="titleId">Most Used Languages</title>
  <desc id="descId">{desc}</desc>
  <style>
    .header {{
      font: 600 18px 'Segoe UI', Ubuntu, Sans-Serif;
      fill: #006AFF;
      animation: fadeInAnimation 0.8s ease-in-out forwards;
    }}
    @supports(-moz-appearance: auto) {{
      .header {{ font-size: 15.5px; }}
    }}
    .lang-name {{
      font: 400 11px "Segoe UI", Ubuntu, Sans-Serif;
      fill: #417E87;
    }}
    .stagger {{
      opacity: 0;
      animation: fadeInAnimation 0.3s ease-in-out forwards;
    }}
    #rect-mask rect {{
      animation: slideInAnimation 1s ease-in-out forwards;
    }}
    @keyframes slideInAnimation {{
      from {{ width: 0; }}
      to {{ width: 250px; }}
    }}
    @keyframes fadeInAnimation {{
      from {{ opacity: 0; }}
      to {{ opacity: 1; }}
    }}
  </style>

  <rect
    data-testid="card-bg"
    x="0.5"
    y="0.5"
    rx="4.5"
    height="99%"
    stroke="#e4e2e2"
    width="299"
    fill="#ffffff00"
    stroke-opacity="0"
  />

  <g data-testid="card-title" transform="translate(25, 35)">
    <g transform="translate(0, 0)">
      <text x="0" y="0" class="header" data-testid="header">Most Used Languages</text>
    </g>
  </g>

  <g data-testid="main-card-body" transform="translate(0, 55)">
    <svg data-testid="lang-items" x="25">
      <mask id="rect-mask">
        <rect x="0" y="0" width="250" height="8" fill="white" rx="5"/>
      </mask>
{rects_markup}
      <g transform="translate(0, 25)">
{cols_markup}
      </g>
    </svg>
  </g>
</svg>
"""


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--fallback-only",
        action="store_true",
        help="Only regenerate cards that are missing or contain error markup.",
    )
    parser.add_argument(
        "--force",
        action="store_true",
        help="Force regeneration of both stats.svg and top-langs.svg via REST API.",
    )
    args = parser.parse_args()

    repo_root = pathlib.Path(__file__).resolve().parents[2]
    profile_dir = repo_root / "profile"
    profile_dir.mkdir(parents=True, exist_ok=True)
    stats_path = profile_dir / "stats.svg"
    langs_path = profile_dir / "top-langs.svg"

    need_stats = args.force or not args.fallback_only or not is_valid_card(stats_path)
    need_langs = args.force or not args.fallback_only or not is_valid_card(langs_path)

    if not need_stats and not need_langs:
        print("Both profile SVG cards are already valid; nothing to refresh.")
        return 0

    token = os.environ.get("GITHUB_TOKEN", "").strip() or None
    repos = fetch_repos(token)
    if not repos:
        print("Failed to fetch public repositories from GitHub REST API.", file=sys.stderr)
        return 1

    if need_stats:
        existing = stats_path.read_text(encoding="utf-8", errors="ignore") if stats_path.exists() else ""
        stars = sum(int(r.get("stargazers_count", 0)) for r in repos)
        commits = safe_search_count(
            f"https://api.github.com/search/commits?q=author:{urllib.parse.quote(USERNAME)}",
            token,
            parse_existing_stat(existing, "commits", 0),
        )
        prs = safe_search_count(
            f"https://api.github.com/search/issues?q=author:{urllib.parse.quote(USERNAME)}+type:pr",
            token,
            parse_existing_stat(existing, "prs", 0),
        )
        issues = safe_search_count(
            f"https://api.github.com/search/issues?q=author:{urllib.parse.quote(USERNAME)}+type:issue",
            token,
            parse_existing_stat(existing, "issues", 0),
        )
        stats_svg = render_stats_svg(
            stars=stars,
            commits=commits,
            prs=prs,
            issues=issues,
            repos=len(repos),
        )
        stats_path.write_text(stats_svg, encoding="utf-8")
        print(f"Refreshed {stats_path} (stars={stars}, commits={commits}, prs={prs}, issues={issues}, repos={len(repos)})")

    if need_langs:
        lang_bytes: dict[str, int] = {}
        lang_counts: dict[str, int] = {}
        for r in repos:
            langs_url = r.get("languages_url")
            if not isinstance(langs_url, str):
                continue
            langs = github_get_json(langs_url, token)
            if not isinstance(langs, dict):
                continue
            for lang, size in langs.items():
                if lang in EXCLUDED_LANGS or not isinstance(size, int) or size <= 0:
                    continue
                lang_bytes[lang] = lang_bytes.get(lang, 0) + size
                lang_counts[lang] = lang_counts.get(lang, 0) + 1

        # Balanced weighting: size_weight=0.5, count_weight=0.5 (matches github-readme-stats)
        weighted = [
            (lang, math.sqrt(lang_bytes[lang]) * math.sqrt(lang_counts[lang]))
            for lang in lang_bytes
        ]
        weighted.sort(key=lambda pair: -pair[1])
        top6 = weighted[:6]
        total_w = sum(w for _, w in top6) or 1.0
        items = [
            (lang, (w / total_w) * 100.0, LANG_COLORS.get(lang, "#8b949e"))
            for lang, w in top6
        ]
        langs_svg = render_top_langs_svg(items)
        langs_path.write_text(langs_svg, encoding="utf-8")
        print("Refreshed", langs_path, [(n, round(p, 2)) for n, p, _ in items])

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
