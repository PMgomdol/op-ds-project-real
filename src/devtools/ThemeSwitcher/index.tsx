"use client";

import { useOpTheme } from "@/hooks/useTheme";
import styles from "./ThemeSwitcher.module.css";

/**
 * @internal
 * 개발 도구 — DS 외부로 export 금지.
 * Storybook preview의 globalTypes로 대체 가능.
 */
export function ThemeSwitcher() {
  const { mode, brand, setMode, setBrand } = useOpTheme();

  return (
    <div className={`op-theme-switcher ${styles.switcher}`} role="group" aria-label="테마 설정">
      {/* Mode 토글 */}
      <div className={styles.group}>
        <button
          type="button"
          onClick={() => setMode("light")}
          aria-pressed={mode === "light"}
          className={[
            "op-theme-switcher__btn",
            styles.btn,
            mode === "light" ? `op-theme-switcher__btn--active ${styles["btn--active"]}` : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          ☀️ Light
        </button>
        <button
          type="button"
          onClick={() => setMode("dark")}
          aria-pressed={mode === "dark"}
          className={[
            "op-theme-switcher__btn",
            styles.btn,
            mode === "dark" ? `op-theme-switcher__btn--active ${styles["btn--active"]}` : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          🌙 Dark
        </button>
      </div>

      <div className={styles.divider} aria-hidden="true" />

      {/* Brand 토글 */}
      <div className={styles.group}>
        <button
          type="button"
          onClick={() => setBrand("openpath")}
          aria-pressed={brand === "openpath"}
          className={[
            "op-theme-switcher__btn",
            styles.btn,
            brand === "openpath" ? `op-theme-switcher__btn--active ${styles["btn--active"]}` : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          🌊 Openpath
        </button>
        <button
          type="button"
          onClick={() => setBrand("duotone")}
          aria-pressed={brand === "duotone"}
          className={[
            "op-theme-switcher__btn",
            styles.btn,
            brand === "duotone" ? `op-theme-switcher__btn--active ${styles["btn--active"]}` : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          🪸 Duotone
        </button>
      </div>

      <div className={styles.divider} aria-hidden="true" />

      {/* 현재 상태 표시 */}
      <span className={styles.status} aria-live="polite">
        {mode === "light" ? "Light" : "Dark"} · {brand === "openpath" ? "Openpath" : "Duotone"}
      </span>
    </div>
  );
}
