import { ThemeSwitcher } from "@/devtools/ThemeSwitcher";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      {/* ── 헤더 ── */}
      <header className={styles.header}>
        <h1 className={`op-text-headline-md ${styles.title}`}>
          Openpath Design System
        </h1>
        <ThemeSwitcher />
      </header>

      <main className={styles.main}>
        {/* ── 1. 컬러 팔레트 견본 ── */}
        <Section title="Color Tokens">
          <div className={styles.grid3}>
            <ColorCard
              label="Brand Primary"
              bg="var(--color-brand-primary)"
              text="var(--color-text-on-brand)"
              value="--color-brand-primary"
            />
            <ColorCard
              label="Brand Subtle"
              bg="var(--color-brand-subtle)"
              text="var(--color-text-default)"
              value="--color-brand-subtle"
            />
            <ColorCard
              label="BG Default"
              bg="var(--color-bg-default)"
              text="var(--color-text-default)"
              value="--color-bg-default"
              bordered
            />
            <ColorCard
              label="BG Subtle"
              bg="var(--color-bg-subtle)"
              text="var(--color-text-default)"
              value="--color-bg-subtle"
              bordered
            />
            <ColorCard
              label="BG Brand"
              bg="var(--color-bg-brand)"
              text="var(--color-text-default)"
              value="--color-bg-brand"
              bordered
            />
            <ColorCard
              label="Interactive Primary"
              bg="var(--color-interactive-primary)"
              text="var(--color-text-on-brand)"
              value="--color-interactive-primary"
            />
          </div>

          {/* 텍스트 상태 */}
          <div className={styles.textStack}>
            <p style={{ color: "var(--color-text-default)" }} className="op-text-body-lg">
              Text Default — --color-text-default
            </p>
            <p style={{ color: "var(--color-text-subtle)" }} className="op-text-body-md">
              Text Subtle — --color-text-subtle
            </p>
            <p style={{ color: "var(--color-text-disabled)" }} className="op-text-body-md">
              Text Disabled — --color-text-disabled (opacity 금지, 전용 토큰 사용)
            </p>
          </div>

          {/* Border / Interactive */}
          <div className={styles.borderRow}>
            <div className={styles.borderSample} style={{ borderColor: "var(--color-border-default)" }}>
              border-default
            </div>
            <div className={styles.borderSample} style={{ borderColor: "var(--color-border-brand)" }}>
              border-brand
            </div>
            <div className={styles.borderSample} style={{ borderColor: "var(--color-border-hover)" }}>
              border-hover
            </div>
          </div>
        </Section>

        {/* ── 2. Shadow 카드 ── */}
        <Section title="Shadows (Dark 모드에서 none)">
          <div className={styles.grid4}>
            <ShadowCard level="01" />
            <ShadowCard level="02" />
            <ShadowCard level="03" />
            <ShadowCard level="04" />
          </div>
        </Section>

        {/* ── 3. Typography 스케일 ── */}
        <Section title="Typography Scale (15개)">
          <TypographyTable />
        </Section>
      </main>
    </div>
  );
}

// ─── 서브 컴포넌트 ─────────────────────────────────────────────────────

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className={styles.section}>
      <h2 className={`op-text-title-md ${styles.sectionTitle}`}>{title}</h2>
      <div className={styles.sectionBody}>{children}</div>
    </section>
  );
}

function ColorCard({
  label,
  bg,
  text,
  value,
  bordered = false,
}: {
  label: string;
  bg: string;
  text: string;
  value: string;
  bordered?: boolean;
}) {
  return (
    <div
      className={styles.colorCard}
      style={{
        background: bg,
        border: bordered ? "1px solid var(--color-border-default)" : undefined,
      }}
    >
      <span
        className={`op-text-label-md ${styles.colorCardLabel}`}
        style={{ color: text }}
      >
        {label}
      </span>
      <code
        className={`op-text-label-sm ${styles.colorCardValue}`}
        style={{ color: text, opacity: 0.7 }}
      >
        {value}
      </code>
    </div>
  );
}

function ShadowCard({ level }: { level: string }) {
  return (
    <div
      className={styles.shadowCard}
      style={{ boxShadow: `var(--shadow-${level})` }}
    >
      <span className="op-text-label-lg">shadow-{level}</span>
      <code className={`op-text-label-sm ${styles.shadowValue}`}>
        var(--shadow-{level})
      </code>
    </div>
  );
}

function TypographyTable() {
  const scales = [
    { cls: "op-text-display-lg", label: "Display Large", size: "57px" },
    { cls: "op-text-display-md", label: "Display Medium", size: "45px" },
    { cls: "op-text-display-sm", label: "Display Small", size: "36px" },
    { cls: "op-text-headline-lg", label: "Headline Large", size: "32px" },
    { cls: "op-text-headline-md", label: "Headline Medium", size: "28px" },
    { cls: "op-text-headline-sm", label: "Headline Small", size: "24px" },
    { cls: "op-text-title-lg", label: "Title Large", size: "22px" },
    { cls: "op-text-title-md", label: "Title Medium", size: "16px / 500" },
    { cls: "op-text-title-sm", label: "Title Small", size: "14px / 500" },
    { cls: "op-text-body-lg", label: "Body Large", size: "16px" },
    { cls: "op-text-body-md", label: "Body Medium", size: "14px" },
    { cls: "op-text-body-sm", label: "Body Small", size: "12px" },
    { cls: "op-text-label-lg", label: "Label Large", size: "14px / 500" },
    { cls: "op-text-label-md", label: "Label Medium", size: "12px / 500" },
    { cls: "op-text-label-sm", label: "Label Small", size: "11px / 500" },
  ] as const;

  return (
    <div className={styles.typoTable}>
      {scales.map(({ cls, label, size }) => (
        <div key={cls} className={styles.typoRow}>
          <div className={styles.typoMeta}>
            <code className={`op-text-label-sm ${styles.typoClass}`}>.{cls}</code>
            <span className={`op-text-label-sm ${styles.typoSize}`}>{size}</span>
          </div>
          <p className={cls} style={{ margin: 0 }}>
            {label} — Pretendard Variable
          </p>
        </div>
      ))}
    </div>
  );
}
