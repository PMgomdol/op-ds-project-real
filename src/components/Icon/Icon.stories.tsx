import React from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Icon } from "./index";
import type { SvgIconProps } from "./Icon.types";
import * as Icons from "./generated";

type SvgComponent = React.FC<SvgIconProps>;

const iconEntries = Object.entries(Icons as Record<string, SvgComponent>).filter(
  ([, Comp]) => typeof Comp === "function",
);

const meta: Meta<typeof Icon> = {
  title: "Components/Icon",
  component: Icon,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "아이콘 카탈로그. `npm run generate:icons` 로 `src/assets/icons/*.svg` 를 자동 등록.",
      },
    },
  },
  argTypes: {
    size: { control: { type: "number" } },
    color: { control: "color" },
    label: { control: "text" },
  },
  args: {
    name: iconEntries[0]?.[0] ?? "ChevronDown",
    size: 24,
  },
};

export default meta;
type Story = StoryObj<typeof Icon>;

const EmptyState = () => (
  <div
    style={{
      padding: "var(--spacing-06)",
      color: "var(--color-text-subtle)",
      fontFamily: "var(--font-family)",
      fontSize: "var(--typography-body-small-size)",
      textAlign: "center",
    }}
  >
    등록된 아이콘이 없습니다. <code>src/assets/icons/*.svg</code> 추가 후
    <br />
    <code>npm run generate:icons</code> 를 실행하세요.
  </div>
);

// 1. Default
export const Default: Story = {
  render: (args) => (iconEntries.length ? <Icon {...args} /> : <EmptyState />),
};

// 2. Catalog — 전체 아이콘 그리드
export const Catalog: Story = {
  parameters: { layout: "padded" },
  render: () => {
    if (iconEntries.length === 0) return <EmptyState />;
    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(100px, 1fr))",
          gap: "var(--spacing-04)",
          width: "100%",
        }}
      >
        {iconEntries.map(([name, IconComponent]) => (
          <div
            key={name}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "var(--spacing-02)",
              padding: "var(--spacing-03)",
              borderRadius: "var(--shape-sm)",
              boxShadow: "inset 0 0 0 1px var(--color-border-default)",
              color: "var(--color-text-default)",
            }}
          >
            <IconComponent size={24} />
            <span
              style={{
                fontSize: "var(--typography-label-small-size)",
                color: "var(--color-text-subtle)",
                fontFamily: "var(--font-family)",
                textAlign: "center",
                wordBreak: "break-all",
              }}
            >
              {name}
            </span>
          </div>
        ))}
      </div>
    );
  },
};

// 3. AllSizes
export const AllSizes: Story = {
  render: (args) => {
    if (iconEntries.length === 0) return <EmptyState />;
    return (
      <div
        style={{
          display: "flex",
          gap: "var(--spacing-04)",
          alignItems: "center",
          color: "var(--color-text-default)",
        }}
      >
        {[16, 20, 24, 32, 48].map((s) => (
          <div
            key={s}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "var(--spacing-01)",
              alignItems: "center",
            }}
          >
            <Icon {...args} size={s} />
            <span
              style={{
                fontSize: "var(--typography-label-small-size)",
                color: "var(--color-text-subtle)",
                fontFamily: "var(--font-family)",
              }}
            >
              {s}px
            </span>
          </div>
        ))}
      </div>
    );
  },
};

// 4. ColorVariants — currentColor 상속 확인
export const ColorVariants: Story = {
  render: (args) => {
    if (iconEntries.length === 0) return <EmptyState />;
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-03)" }}>
        {[
          { color: "var(--color-text-default)", label: "text-default (상속)" },
          { color: "var(--color-brand-primary)", label: "brand-primary" },
          { color: "var(--color-status-error)", label: "status-error" },
          { color: "var(--color-text-disabled)", label: "text-disabled" },
        ].map(({ color, label }) => (
          <div
            key={label}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--spacing-03)",
              color,
              fontFamily: "var(--font-family)",
              fontSize: "var(--typography-body-small-size)",
            }}
          >
            <Icon {...args} />
            <span>{label}</span>
          </div>
        ))}
      </div>
    );
  },
};

// 5. WithAccessibility — label 있음/없음 비교
export const WithAccessibility: Story = {
  render: (args) => {
    if (iconEntries.length === 0) return <EmptyState />;
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-03)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-03)" }}>
          <Icon {...args} />
          <code style={{ fontFamily: "var(--font-family-mono)", fontSize: "var(--typography-body-small-size)" }}>
            {'<Icon name="..." />'} → 장식용 (aria-hidden 효과)
          </code>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-03)" }}>
          <Icon {...args} label="확장" />
          <code style={{ fontFamily: "var(--font-family-mono)", fontSize: "var(--typography-body-small-size)" }}>
            {'<Icon name="..." label="확장" />'} → role="img" + aria-label
          </code>
        </div>
      </div>
    );
  },
};
