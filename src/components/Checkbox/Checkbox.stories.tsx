import React from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Checkbox } from "./index";

const sizes = ["sm", "md", "lg"] as const;

const meta: Meta<typeof Checkbox> = {
  title: "Components/Checkbox",
  component: Checkbox,
  parameters: { layout: "centered" },
  argTypes: {
    size: { control: { type: "inline-radio" }, options: sizes },
    disabled: { control: "boolean" },
    defaultChecked: { control: "boolean" },
    indeterminate: { control: "boolean" },
  },
  args: {
    size: "md",
    label: "이용약관에 동의합니다",
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

const Stack = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-03)", alignItems: "flex-start" }}>
    {children}
  </div>
);

// 1. Default
export const Default: Story = {};

// 2. AllSizes
export const AllSizes: Story = {
  render: (args) => (
    <Stack>
      {sizes.map((s) => (
        <Checkbox key={s} {...args} size={s} label={`Size ${s}`} />
      ))}
    </Stack>
  ),
};

// 3. Checked
export const Checked: Story = {
  args: { defaultChecked: true, label: "선택됨" },
};

// 4. Unchecked
export const Unchecked: Story = {
  args: { defaultChecked: false, label: "선택 안 됨" },
};

// 5. Disabled
export const Disabled: Story = {
  args: { disabled: true, label: "비활성" },
};

// 6. DisabledChecked
export const DisabledChecked: Story = {
  args: { disabled: true, defaultChecked: true, label: "비활성 (선택됨)" },
};

// 7. WithLabel
export const WithLabel: Story = {
  args: { label: "뉴스레터를 구독하겠습니다" },
};

// 8. WithHelperText
export const WithHelperText: Story = {
  args: {
    label: "이용약관에 동의합니다",
    helperText: "필수 항목 · 동의하지 않으면 가입할 수 없습니다",
  },
};

// 9. Indeterminate (부모-자식 체크 패턴)
export const Indeterminate: Story = {
  render: () => {
    const [children, setChildren] = React.useState([false, true, false]);
    const allChecked = children.every(Boolean);
    const someChecked = children.some(Boolean);
    const parentIndeterminate = someChecked && !allChecked;

    return (
      <Stack>
        <Checkbox
          label="전체 선택"
          checked={allChecked}
          indeterminate={parentIndeterminate}
          onChange={(e) => setChildren(children.map(() => e.target.checked))}
        />
        <div style={{ paddingLeft: "var(--spacing-06)", display: "flex", flexDirection: "column", gap: "var(--spacing-02)" }}>
          {children.map((c, i) => (
            <Checkbox
              key={i}
              label={`하위 항목 ${i + 1}`}
              checked={c}
              onChange={(e) => {
                const next = [...children];
                next[i] = e.target.checked;
                setChildren(next);
              }}
            />
          ))}
        </div>
      </Stack>
    );
  },
};
