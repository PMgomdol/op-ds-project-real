import StyleDictionary from "style-dictionary";
import type { TransformedToken, Config } from "style-dictionary/types";
import * as fs from "fs";
import * as path from "path";

const BUILD_PATH = "src/styles/";

// ─────────────────────────────────────────────────────────────────────
// Filters
// ─────────────────────────────────────────────────────────────────────

/** Global 팔레트 토큰을 출력에서 제외합니다. */
function excludePalette(token: TransformedToken): boolean {
  return !(token.path[0] === "color" && token.path[1] === "palette");
}

/** 특정 파일에서 정의된 토큰만 포함합니다 (오버라이드 전용 출력). */
function fromFile(fragment: string) {
  return (token: TransformedToken): boolean =>
    token.filePath.replace(/\\/g, "/").includes(fragment);
}

// ─────────────────────────────────────────────────────────────────────
// Shadow & extras (SD로 관리하지 않는 CSS 변수)
// ─────────────────────────────────────────────────────────────────────

const SHADOW_LIGHT = `
/* ── Shadows (직접 관리 — SD 미포함) ── */
:root {
  --shadow-01: 0 1px 4px rgba(21,27,30,0.08);
  --shadow-02: 0 2px 8px rgba(21,27,30,0.12);
  --shadow-03: 0 4px 16px rgba(21,27,30,0.12);
  --shadow-04: 0 8px 24px rgba(21,27,30,0.20);
}
`;

const SHADOW_DARK = `
/* ── Shadows (dark: none) ── */
.dark {
  --shadow-01: none;
  --shadow-02: none;
  --shadow-03: none;
  --shadow-04: none;
}
`;

const TYPOGRAPHY_EXTRAS = `
/* ── Typography & font (직접 관리 — SD 미포함) ── */
:root {
  --font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, sans-serif;
  --font-family-mono: "SF Mono", SFMono-Regular, ui-monospace, Menlo, Consolas, monospace;
  --font-size-xs: 0.75rem;
  --font-size-sm: 0.875rem;
  --font-size-md: 1rem;
  --font-size-lg: 1.125rem;
  --font-size-xl: 1.25rem;
  --font-size-2xl: 1.5rem;
  --font-size-3xl: 1.875rem;
  --font-size-4xl: 2.25rem;
  --font-weight-regular: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
  --line-height-tight: 1.25;
  --line-height-normal: 1.5;
  --line-height-relaxed: 1.75;
  --letter-spacing-tight: -0.025em;
  --letter-spacing-normal: 0;
  --letter-spacing-wide: 0.025em;
  --touch-target-min: 3rem;
}
`;

// ─────────────────────────────────────────────────────────────────────
// Build functions
// ─────────────────────────────────────────────────────────────────────

async function buildLight(): Promise<void> {
  const config: Config = {
    usesDtcg: true,
    source: [
      "tokens/color/global.json",
      "tokens/color/semantic-light.json",
      "tokens/spacing/index.json",
      "tokens/motion/index.json",
      "tokens/typography/index.json",
    ],
    platforms: {
      css: {
        transformGroup: "css",
        buildPath: BUILD_PATH,
        files: [
          {
            destination: "tokens.css",
            format: "css/variables",
            filter: excludePalette,
            options: {
              selector: ":root",
              outputReferences: false,
            },
          },
        ],
      },
    },
  };

  const sd = new StyleDictionary(config);
  await sd.buildAllPlatforms();

  fs.appendFileSync(path.join(BUILD_PATH, "tokens.css"), SHADOW_LIGHT + TYPOGRAPHY_EXTRAS, "utf-8");
  console.log("  ✓ tokens.css");
}

async function buildDark(): Promise<void> {
  const config: Config = {
    usesDtcg: true,
    source: [
      "tokens/color/global.json",
      "tokens/color/semantic-dark.json",
    ],
    platforms: {
      css: {
        transformGroup: "css",
        buildPath: BUILD_PATH,
        files: [
          {
            destination: "tokens-dark.css",
            format: "css/variables",
            filter: fromFile("semantic-dark"),
            options: {
              selector: ".dark",
              outputReferences: false,
            },
          },
        ],
      },
    },
  };

  const sd = new StyleDictionary(config);
  await sd.buildAllPlatforms();

  fs.appendFileSync(path.join(BUILD_PATH, "tokens-dark.css"), SHADOW_DARK, "utf-8");
  console.log("  ✓ tokens-dark.css");
}

async function buildDuotone(): Promise<void> {
  const config: Config = {
    usesDtcg: true,
    source: [
      "tokens/color/global.json",
      "tokens/color/brand-duotone.json",
    ],
    platforms: {
      css: {
        transformGroup: "css",
        buildPath: BUILD_PATH,
        files: [
          {
            destination: "tokens-duotone.css",
            format: "css/variables",
            filter: fromFile("brand-duotone"),
            options: {
              selector: '[data-brand="duotone"]',
              outputReferences: false,
            },
          },
        ],
      },
    },
  };

  const sd = new StyleDictionary(config);
  await sd.buildAllPlatforms();

  console.log("  ✓ tokens-duotone.css");
}

// ─────────────────────────────────────────────────────────────────────
// Entry point
// ─────────────────────────────────────────────────────────────────────

async function main(): Promise<void> {
  console.log("\n🔨 Building design tokens...\n");

  await buildLight();
  await buildDark();
  await buildDuotone();

  console.log("\n✅ Token build complete\n");
}

main().catch((err: unknown) => {
  console.error("❌ Build failed:", err);
  process.exit(1);
});
