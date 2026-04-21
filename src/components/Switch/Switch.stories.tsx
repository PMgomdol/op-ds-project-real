import React from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Switch } from "./index";

const sizes = ["sm", "md", "lg"] as const;

const meta: Meta<typeof Switch> = {
  title: "Components/Switch",
  component: Switch,
  parameters: { layout: "centered" },
  argTypes: {
    size: { control: { type: "inline-radio" }, options: sizes },
    labelPosition: { control: { type: "inline-radio" }, options: ["left", "right"] },
    disabled: { control: "boolean" },
    defaultChecked: { control: "boolean" },
  },
  args: {
    size: "md",
    label: "알림 허용",
    labelPosition: "right",
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<typeof Switch>;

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
        <Switch key={s} {...args} size={s} label={`Size ${s}`} />
      ))}
    </Stack>
  ),
};

// 3. Checked
export const Checked: Story = {
  args: { defaultChecked: true, label: "켜짐" },
};

// 4. Unchecked
export const Unchecked: Story = {
  args: { defaultChecked: false, label: "꺼짐" },
};

// 5. Disabled
export const Disabled: Story = {
  args: { disabled: true, label: "비활성" },
};

// 6. DisabledChecked
export const DisabledChecked: Story = {
  args: { disabled: true, defaultChecked: true, label: "비활성 (켜짐)" },
};

// 7. WithLabel
export const WithLabel: Story = {
  args: { label: "다크 모드" },
};

// 8. WithHelperText
export const WithHelperText: Story = {
  args: {
    label: "이메일 알림",
    helperText: "중요 업데이트와 보안 알림을 이메일로 받습니다",
    defaultChecked: true,
  },
};

// 9. LabelLeft
export const LabelLeft: Story = {
  args: { labelPosition: "left", label: "다크 모드", defaultChecked: true },
};
