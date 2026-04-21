import React from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Radio } from "./index";

const sizes = ["sm", "md", "lg"] as const;

const meta: Meta<typeof Radio> = {
  title: "Components/Radio",
  component: Radio,
  parameters: { layout: "centered" },
  argTypes: {
    size: { control: { type: "inline-radio" }, options: sizes },
    disabled: { control: "boolean" },
    defaultChecked: { control: "boolean" },
  },
  args: {
    size: "md",
    label: "옵션 A",
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<typeof Radio>;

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
        <Radio key={s} {...args} size={s} label={`Size ${s}`} name={`size-${s}`} />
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
  args: { label: "이메일 알림 수신" },
};

// 8. WithHelperText
export const WithHelperText: Story = {
  args: {
    label: "마케팅 정보 수신",
    helperText: "신제품 소식과 프로모션을 이메일로 받습니다",
  },
};

// 9. RadioGroup
export const RadioGroup: Story = {
  render: () => {
    const [value, setValue] = React.useState("b");
    return (
      <Stack>
        {[
          { v: "a", label: "Openpath Mint" },
          { v: "b", label: "Duotone Coral" },
          { v: "c", label: "시스템 기본" },
        ].map((opt) => (
          <Radio
            key={opt.v}
            name="theme"
            value={opt.v}
            checked={value === opt.v}
            onChange={(e) => setValue(e.target.value)}
            label={opt.label}
          />
        ))}
      </Stack>
    );
  },
};
