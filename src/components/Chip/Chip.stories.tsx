import React from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Chip } from "./index";

const variants = ["assist", "filter", "input", "suggestion"] as const;
const sizes = ["sm", "md"] as const;

const meta: Meta<typeof Chip> = {
  title: "Components/Chip",
  component: Chip,
  parameters: { layout: "centered" },
  argTypes: {
    variant: { control: { type: "inline-radio" }, options: variants },
    size: { control: { type: "inline-radio" }, options: sizes },
    selected: { control: "boolean" },
    disabled: { control: "boolean" },
    leadingIcon: { control: false },
    trailingIcon: { control: false },
  },
  args: {
    variant: "assist",
    size: "md",
    children: "Chip",
    selected: false,
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<typeof Chip>;

const Row = ({ children, label }: { children: React.ReactNode; label?: string }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-02)" }}>
    {label && (
      <span
        style={{
          fontFamily: "var(--font-family)",
          fontSize: "var(--typography-label-small-size)",
          color: "var(--color-text-subtle)",
          textTransform: "uppercase",
          letterSpacing: "var(--typography-label-small-letter-spacing)",
        }}
      >
        {label}
      </span>
    )}
    <div style={{ display: "flex", gap: "var(--spacing-02)", flexWrap: "wrap", alignItems: "center" }}>
      {children}
    </div>
  </div>
);

const Stack = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-05)", width: "min(640px, 100%)" }}>
    {children}
  </div>
);

const StarIcon = () => (
  <svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" aria-hidden="true">
    <path
      d="m12 3 2.7 6 6.3.6-4.8 4.2 1.5 6.2L12 16.8 6.3 20l1.5-6.2L3 9.6l6.3-.6L12 3Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// 1. Default
export const Default: Story = {};

// 2. AllVariants
export const AllVariants: Story = {
  render: (args) => (
    <Row>
      {variants.map((v) => (
        <Chip key={v} {...args} variant={v} selected={v === "filter" ? true : undefined}>
          {v}
        </Chip>
      ))}
    </Row>
  ),
};

// 3. AllSizes
export const AllSizes: Story = {
  render: () => (
    <Stack>
      {variants.map((v) => (
        <Row key={v} label={v}>
          {sizes.map((s) => (
            <Chip key={s} variant={v} size={s} selected={v === "filter"} onDelete={v === "input" ? () => {} : undefined}>
              {v} / {s}
            </Chip>
          ))}
        </Row>
      ))}
    </Stack>
  ),
};

// 4. FilterChipGroup — 다중 선택
export const FilterChipGroup: Story = {
  render: () => {
    const options = ["민트", "코랄", "화이트", "블랙", "그레이"];
    const [selected, setSelected] = React.useState<Set<string>>(new Set(["민트"]));
    const toggle = (v: string) => {
      const next = new Set(selected);
      if (next.has(v)) next.delete(v);
      else next.add(v);
      setSelected(next);
    };
    return (
      <Row label={`선택됨: ${Array.from(selected).join(", ") || "없음"}`}>
        {options.map((o) => (
          <Chip
            key={o}
            variant="filter"
            selected={selected.has(o)}
            onClick={() => toggle(o)}
          >
            {o}
          </Chip>
        ))}
      </Row>
    );
  },
};

// 5. InputChipGroup — 태그별 삭제
export const InputChipGroup: Story = {
  render: () => {
    const [tags, setTags] = React.useState([
      "design-system",
      "m3",
      "openpath",
      "duotone",
      "accessibility",
    ]);
    const remove = (t: string) => setTags((prev) => prev.filter((x) => x !== t));
    return (
      <Row label={`태그 ${tags.length}개`}>
        {tags.length === 0 ? (
          <span style={{ color: "var(--color-text-subtle)", fontSize: "var(--typography-body-small-size)" }}>
            모든 태그가 제거되었습니다
          </span>
        ) : (
          tags.map((t) => (
            <Chip
              key={t}
              variant="input"
              onDelete={() => remove(t)}
              aria-label={t}
            >
              {t}
            </Chip>
          ))
        )}
      </Row>
    );
  },
};

// 6. WithLeadingIcon
export const WithLeadingIcon: Story = {
  args: {
    children: "즐겨찾기",
    leadingIcon: <StarIcon />,
  },
};

// 7. WithTrailingIcon
export const WithTrailingIcon: Story = {
  args: {
    children: "더 보기",
    trailingIcon: <ArrowIcon />,
    variant: "suggestion",
  },
};

// 8. Disabled
export const Disabled: Story = {
  render: () => (
    <Row>
      {variants.map((v) => (
        <Chip
          key={v}
          variant={v}
          disabled
          selected={v === "filter"}
          onDelete={v === "input" ? () => {} : undefined}
        >
          {v}
        </Chip>
      ))}
    </Row>
  ),
};

// 9. SelectedFilter
export const SelectedFilter: Story = {
  args: {
    variant: "filter",
    selected: true,
    children: "선택된 필터",
  },
};
