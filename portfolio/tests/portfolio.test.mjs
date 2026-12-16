import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORTFOLIO_ROOT = path.resolve(__dirname, "..");
const REPO_ROOT = path.resolve(PORTFOLIO_ROOT, "..");
const nodeRequire = createRequire(import.meta.url);

const moduleCache = new Map();

function loadTsModule(filePath, mocks = {}) {
  const resolved = path.resolve(filePath);
  if (moduleCache.has(resolved)) return moduleCache.get(resolved).exports;

  const source = fs.readFileSync(resolved, "utf8");
  const { outputText } = ts.transpileModule(source, {
    fileName: resolved,
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
      jsx: ts.JsxEmit.ReactJSX,
    },
  });

  const mod = { exports: {} };
  moduleCache.set(resolved, mod);

  const localRequire = (specifier) => {
    if (Object.hasOwn(mocks, specifier)) return mocks[specifier];
    if (specifier.startsWith(".")) {
      const base = path.resolve(path.dirname(resolved), specifier);
      for (const candidate of [base, `${base}.ts`, `${base}.tsx`, path.join(base, "index.ts")]) {
        if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
          return loadTsModule(candidate, mocks);
        }
      }
    }
    return nodeRequire(specifier);
  };

  const fn = new vm.Script(
    `(function(exports, require, module, __filename, __dirname) {\n${outputText}\n})`,
    { filename: resolved },
  ).runInThisContext();
  fn(mod.exports, localRequire, mod, resolved, path.dirname(resolved));
  return mod.exports;
}

const themeMod = loadTsModule(path.join(PORTFOLIO_ROOT, "app/lib/theme.ts"));
const preloaderMod = loadTsModule(path.join(PORTFOLIO_ROOT, "app/lib/preloader.ts"));
const projectsMod = loadTsModule(path.join(PORTFOLIO_ROOT, "app/data/projectDetails.ts"));
const metadataMod = loadTsModule(path.join(PORTFOLIO_ROOT, "app/lib/metadata.ts"));
const searchMod = loadTsModule(path.join(PORTFOLIO_ROOT, "app/lib/search.ts"));
const i18nMod = loadTsModule(path.join(PORTFOLIO_ROOT, "app/i18n.ts"), {
  react: {
    createContext: (def) => ({ _defaultValue: def }),
    useContext: (ctx) => ctx._defaultValue,
  },
});

function runThemeInitScript(savedValue, shouldThrow = false) {
  const attrs = new Map();
  let metaThemeColor = "#090a0f";

  const sandbox = {
    localStorage: {
      getItem(key) {
        assert.equal(key, themeMod.THEME_STORAGE_KEY);
        if (shouldThrow) throw new Error("SecurityError");
        return savedValue;
      },
    },
    document: {
      documentElement: {
        setAttribute(name, val) {
          attrs.set(name, val);
        },
      },
      querySelector(selector) {
        if (selector === 'meta[name="theme-color"]') {
          return {
            setAttribute(_name, val) {
              metaThemeColor = val;
            },
          };
        }
        return null;
      },
    },
  };

  vm.runInNewContext(themeMod.THEME_INIT_SCRIPT, sandbox);
  return { dataTheme: attrs.get("data-theme"), metaThemeColor };
}

test("theme helper and inline FOUC script apply light/dark safely", () => {
  assert.equal(themeMod.parseTheme("light"), "light");
  assert.equal(themeMod.parseTheme("dark"), "dark");
  assert.equal(themeMod.parseTheme(null), "dark");
  assert.equal(themeMod.parseTheme("unexpected"), "dark");

  const lightRun = runThemeInitScript("light");
  assert.equal(lightRun.dataTheme, "light");
  assert.equal(lightRun.metaThemeColor, themeMod.THEME_COLORS.light);

  const darkRun = runThemeInitScript("dark");
  assert.equal(darkRun.dataTheme, "dark");
  assert.equal(darkRun.metaThemeColor, themeMod.THEME_COLORS.dark);

  const defaultRun = runThemeInitScript(null);
  assert.equal(defaultRun.dataTheme, "dark");
  assert.equal(defaultRun.metaThemeColor, themeMod.THEME_COLORS.dark);

  assert.doesNotThrow(() => runThemeInitScript("light", true));
});

test("preloader skips on prefers-reduced-motion and repeat visits in session", () => {
  assert.ok(preloaderMod.PRELOADER_DURATION_MS <= 400);

  const store = new Map();
  const mockStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, v),
  };

  assert.equal(
    preloaderMod.shouldShowPreloader({ prefersReducedMotion: true, storage: mockStorage }),
    false,
  );
  assert.equal(store.size, 0);

  assert.equal(
    preloaderMod.shouldShowPreloader({ prefersReducedMotion: false, storage: mockStorage }),
    true,
  );
  assert.equal(store.get(preloaderMod.PRELOADER_SEEN_KEY), "1");

  assert.equal(
    preloaderMod.shouldShowPreloader({ prefersReducedMotion: false, storage: mockStorage }),
    false,
  );

  const throwingStorage = {
    getItem() {
      throw new Error("SecurityError");
    },
    setItem() {
      throw new Error("SecurityError");
    },
  };
  assert.equal(
    preloaderMod.shouldShowPreloader({ prefersReducedMotion: false, storage: throwingStorage }),
    true,
  );
});

test("project single source of truth has complete data, valid assets, and working filters", () => {
  const projects = projectsMod.PROJECT_DETAILS;
  assert.equal(projects.length, 9);
  assert.equal(
    projectsMod.getProjectDetail("procon-2026")?.github,
    "https://github.com/khoazandev/Procon-2026",
  );

  const slugs = new Set();
  for (const p of projects) {
    assert.ok(p.slug && !slugs.has(p.slug), `duplicate or empty slug: ${p.slug}`);
    slugs.add(p.slug);
    assert.equal(projectsMod.getProjectDetail(p.slug)?.slug, p.slug);
    assert.ok(p.cardDesc.en && p.cardDesc.vi, `missing cardDesc for ${p.slug}`);
    assert.ok(p.cardHighlights.length >= 3, `missing cardHighlights for ${p.slug}`);
    assert.ok(p.searchTitle.en && p.searchTitle.vi, `missing searchTitle for ${p.slug}`);
    assert.ok(p.searchSubtitle.en && p.searchSubtitle.vi, `missing searchSubtitle for ${p.slug}`);
    assert.ok(p.tech.length > 0, `missing tech tags for ${p.slug}`);
    const privateRepoPattern = /github\.com\/khoazandev\/(?:InterviewBridge-AI|Axiom-meeting-protocol|carrers-go)\b|raw\.githubusercontent\.com\/khoazandev\/(?:InterviewBridge-AI|Axiom-meeting-protocol|carrers-go)\b|github:khoazandev\/(?:InterviewBridge-AI|Axiom-meeting-protocol|carrers-go)\b/i;
    if (p.github !== undefined) {
      assert.match(p.github, /^https:\/\/github\.com\//);
      assert.doesNotMatch(p.github, privateRepoPattern, `private repo linked in ${p.slug}`);
    }
    if (p.release !== undefined) {
      assert.doesNotMatch(p.release, privateRepoPattern, `private release linked in ${p.slug}`);
    }
    for (const cmd of p.commands) {
      assert.doesNotMatch(cmd.code, privateRepoPattern, `private repo URL in command for ${p.slug}`);
    }
    if (p.preview) {
      const relAsset = p.preview.replace(/^\/khoazandev\//, "");
      assert.ok(
        fs.existsSync(path.join(PORTFOLIO_ROOT, "public", relAsset)),
        `missing public asset ${p.preview}`,
      );
    }
  }

  assert.equal(projectsMod.getProjectDetail("non-existent"), undefined);
  assert.equal(projectsMod.getProjectDetail(null), undefined);

  assert.equal(projectsMod.filterProjectsByTech("All").length, projects.length);
  for (const tech of projectsMod.PROJECT_FILTER_TECHS) {
    assert.ok(
      projectsMod.filterProjectsByTech(tech).length > 0,
      `filter tech ${tech} matches 0 projects`,
    );
  }
});

test("InterviewBridge AI is positioned as a mock interview practice tool with private repo status", () => {
  const ib = projectsMod.getProjectDetail("interviewbridge-ai");
  assert.ok(ib, "missing interviewbridge-ai project");
  assert.equal(ib.github, undefined);
  assert.equal(ib.release, undefined);

  const bannedPattern = /\b(?:copilot|stealth|undetectable|invisible|overlay|during live interviews?|real-time (?:bilingual )?(?:\(en → vi\) )?(?:ai )?interview assistant)\b|trợ lý phỏng vấn|phỏng vấn thật|lớp phủ/i;
  const serializedProject = JSON.stringify(ib);
  assert.doesNotMatch(serializedProject, bannedPattern);
  assert.match(serializedProject, /mock interview|luyện phỏng vấn/i);

  const readmeLine = fs
    .readFileSync(path.join(REPO_ROOT, "README.md"), "utf8")
    .split(/\r?\n/)
    .find((line) => /InterviewBridge/i.test(line));
  assert.ok(readmeLine, "missing InterviewBridge line in root README.md");
  assert.doesNotMatch(readmeLine, bannedPattern);
  assert.match(readmeLine, /mock[- ]interview|practice/i);

  assert.doesNotMatch(i18nMod.translations.en["chat.a.projects"], bannedPattern);
  assert.doesNotMatch(i18nMod.translations.vi["chat.a.projects"], bannedPattern);
});

test("root and per-project static metadata builder produces valid OpenGraph/Twitter tags", () => {
  assert.ok(metadataMod.ROOT_METADATA.openGraph);
  assert.ok(metadataMod.ROOT_METADATA.twitter);
  assert.equal(metadataMod.ROOT_METADATA.alternates?.canonical, metadataMod.SITE_URL);

  const nextConfigSource = fs.readFileSync(path.join(PORTFOLIO_ROOT, "next.config.ts"), "utf8");
  assert.match(nextConfigSource, /trailingSlash:\s*true/);

  for (const p of projectsMod.PROJECT_DETAILS) {
    const meta = metadataMod.buildProjectMetadata(p);
    assert.equal(meta.title, p.title);
    assert.equal(meta.description, p.tagline.en);
    assert.equal(meta.alternates?.canonical, `${metadataMod.SITE_URL}projects/${p.slug}/`);
    assert.equal(meta.openGraph.url, `${metadataMod.SITE_URL}projects/${p.slug}/`);
    assert.equal(meta.openGraph.title, `${p.title} — Lê Văn Khoa`);

    const expectedImage = p.preview
      ? `${metadataMod.SITE_ORIGIN}${p.preview}`
      : metadataMod.OG_IMAGE;
    assert.equal(meta.openGraph.images[0].url, expectedImage);
    assert.equal(meta.twitter.images[0], expectedImage);
  }
});

test("bilingual accent-insensitive search indexes EN, VI, and tech tags with basePath-safe routes", () => {
  const enItems = searchMod.buildSearchItems("en", i18nMod.getTranslator("en"));
  const viItems = searchMod.buildSearchItems("vi", i18nMod.getTranslator("vi"));

  assert.ok(
    searchMod.filterSearchItems(enItems, "tuyen dung").some((r) => r.projectSlug === "smarthire"),
    "accentless Vietnamese query should match in EN mode",
  );
  assert.ok(
    searchMod.filterSearchItems(viItems, "recruitment").some((r) => r.projectSlug === "smarthire"),
    "English query should match in VI mode",
  );
  assert.ok(
    searchMod.filterSearchItems(viItems, "solver").some((r) => r.projectSlug === "procon-2026"),
    "English keyword should match procon-2026 in VI mode",
  );
  assert.ok(
    searchMod.filterSearchItems(viItems, "spring security").some((r) => r.projectSlug === "smarthire-backend"),
    "tech stack keyword should match project in VI mode",
  );

  for (const item of [...enItems, ...viItems]) {
    if (!item.projectSlug) {
      assert.match(item.href, /^\/#/, `non-project search link should start with /#: ${item.href}`);
    }
  }
});

test("i18n EN and VI keys have 100% parity and no legacy duplicated project keys", () => {
  const enKeys = Object.keys(i18nMod.translations.en).sort();
  const viKeys = Object.keys(i18nMod.translations.vi).sort();
  assert.deepEqual(enKeys, viKeys);
  assert.equal(
    enKeys.some((k) => /^projects\.\d+\./.test(k)),
    false,
    "legacy indexed projects.<n>.* keys should be removed in favor of PROJECT_DETAILS",
  );
});

test("GitHub profile SVG cards are valid and contain no error card or unsafe active content", () => {
  for (const name of ["stats.svg", "top-langs.svg"]) {
    const svgPath = path.join(REPO_ROOT, "profile", name);
    assert.ok(fs.existsSync(svgPath), `missing ${svgPath}`);
    const content = fs.readFileSync(svgPath, "utf8");
    assert.match(content, /<svg\b/i);
    assert.doesNotMatch(content, /Something went wrong/i);
    assert.doesNotMatch(content, /Resource not accessible/i);
    assert.doesNotMatch(
      content,
      /<script|onload=|javascript:|<foreignObject|\bon[a-z]+\s*=/i,
    );
  }
});

function readWorkflow(name) {
  return fs.readFileSync(path.join(REPO_ROOT, ".github", "workflows", name), "utf8");
}

function getJobBlock(yamlText, jobName) {
  const lines = yamlText.split(/\r?\n/);
  const startIdx = lines.findIndex((line) => line === `  ${jobName}:`);
  assert.notEqual(startIdx, -1, `missing job "${jobName}"`);
  let endIdx = lines.length;
  for (let i = startIdx + 1; i < lines.length; i += 1) {
    if (/^  [A-Za-z0-9_-]+:\s*$/.test(lines[i])) {
      endIdx = i;
      break;
    }
  }
  return lines.slice(startIdx, endIdx).join("\n");
}

test("all GitHub Actions workflows pin every remote action to a full 40-char commit SHA", () => {
  const workflowsDir = path.join(REPO_ROOT, ".github", "workflows");
  const files = fs
    .readdirSync(workflowsDir)
    .filter((f) => f.endsWith(".yml") || f.endsWith(".yaml"));

  assert.ok(files.includes("readme-stats.yml"));
  assert.ok(files.includes("nextjs.yml"));

  for (const file of files) {
    const content = readWorkflow(file);
    const usesMatches = [...content.matchAll(/^\s*(?:-\s*)?uses:\s*([^\s#]+)/gm)];
    assert.ok(usesMatches.length > 0, `expected at least one uses: in ${file}`);

    for (const match of usesMatches) {
      const ref = match[1];
      if (ref.startsWith("./")) continue;
      assert.match(
        ref,
        /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+(?:\/[A-Za-z0-9_.-]+)*@[0-9a-f]{40}$/,
        `${file} has unpinned action ref: ${ref}`,
      );
    }
  }
});

test("readme-stats workflow separates read/write privileges and validates SVGs before commit", () => {
  const wf = readWorkflow("readme-stats.yml");

  assert.match(wf, /^permissions:\s*\{\s*\}\s*$/m);
  assert.match(
    wf,
    /uses:\s*readme-tools\/github-readme-stats-action@[0-9a-f]{40}\b/,
  );

  const generateJob = getJobBlock(wf, "generate");
  assert.match(generateJob, /contents:\s*read/);
  assert.doesNotMatch(generateJob, /:\s*write\b/);
  assert.match(generateJob, /readme-tools\/github-readme-stats-action@/);

  const commitJob = getJobBlock(wf, "commit");
  assert.match(commitJob, /needs:\s*generate\b/);
  assert.match(commitJob, /contents:\s*write/);
  assert.doesNotMatch(commitJob, /readme-tools\/github-readme-stats-action/);

  const validateIdx = commitJob.indexOf("Validate generated SVGs");
  const commitIdx = commitJob.indexOf("Commit cards");
  assert.ok(validateIdx !== -1 && commitIdx !== -1 && validateIdx < commitIdx);

  const patternMatch = commitJob.match(/grep\s+-qiE\s+"([^"]*<script[^"]*)"/);
  assert.ok(patternMatch, "expected SVG unsafe-content grep pattern before commit");
  const rawPattern = patternMatch[1];
  for (const requiredToken of ["<script", "onload=", "javascript:", "<foreignObject"]) {
    assert.ok(rawPattern.includes(requiredToken), `missing ${requiredToken} in SVG guard`);
  }

  const unsafeRegex = new RegExp(rawPattern.replaceAll("[[:space:]]", "\\s"), "i");
  const maliciousPayloads = [
    '<svg><script>alert(1)</script></svg>',
    '<svg><SCRIPT src="https://evil.test/x.js"></SCRIPT></svg>',
    '<svg onload="alert(1)"></svg>',
    '<svg ONLOAD = "alert(1)"></svg>',
    '<svg><image href="x" onerror="alert(1)"/></svg>',
    '<svg><a href="javascript:alert(1)">click</a></svg>',
    '<svg><a xlink:href="JAVASCRIPT:alert(1)">click</a></svg>',
    '<svg><foreignObject><body>injected</body></foreignObject></svg>',
  ];
  for (const payload of maliciousPayloads) {
    assert.match(payload, unsafeRegex, `SVG guard failed to block: ${payload}`);
  }

  for (const name of ["stats.svg", "top-langs.svg"]) {
    const svg = fs.readFileSync(path.join(REPO_ROOT, "profile", name), "utf8");
    assert.doesNotMatch(svg, unsafeRegex, `SVG guard false-positived on profile/${name}`);
  }
});

test("nextjs workflow enforces least privilege per job and uses npm ci", () => {
  const wf = readWorkflow("nextjs.yml");

  assert.match(wf, /^permissions:\s*\{\s*\}\s*$/m);

  const buildJob = getJobBlock(wf, "build");
  assert.match(buildJob, /contents:\s*read/);
  assert.match(buildJob, /pages:\s*read/);
  assert.doesNotMatch(buildJob, /:\s*write\b/);
  assert.match(buildJob, /run:\s*npm ci\b/);
  assert.doesNotMatch(buildJob, /run:\s*npm (?:i|install)\b/);

  const deployJob = getJobBlock(wf, "deploy");
  assert.match(deployJob, /needs:\s*build\b/);
  assert.match(deployJob, /pages:\s*write/);
  assert.match(deployJob, /id-token:\s*write/);
  assert.doesNotMatch(deployJob, /contents:\s*write/);
});

test("Dependabot monitors npm in /portfolio and github-actions", () => {
  const dependabotPath = path.join(REPO_ROOT, ".github", "dependabot.yml");
  assert.ok(fs.existsSync(dependabotPath), "missing .github/dependabot.yml");
  const content = fs.readFileSync(dependabotPath, "utf8");

  assert.match(content, /^version:\s*2\s*$/m);
  assert.match(
    content,
    /package-ecosystem:\s*["']?npm["']?[\s\S]*?directory:\s*["']?\/portfolio["']?[\s\S]*?schedule:\s*\r?\n\s+interval:/,
  );
  assert.match(
    content,
    /package-ecosystem:\s*["']?github-actions["']?[\s\S]*?directory:\s*["']?\/["']?[\s\S]*?schedule:\s*\r?\n\s+interval:/,
  );
});
