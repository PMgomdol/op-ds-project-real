import React from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TextField } from "./index";

const variants = ["outlined", "filled"] as const;
const sizes = ["sm", "md", "lg"] as const;

const meta: Meta<typeof TextField> = {
  title: "Components/TextField",
  component: TextField,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "OPENPATH DS TextField — M3 기반 outlined/filled × sm/md/lg. 모든 색상·크기는 Semantic Token만 참조.",
      },
    },
  },
  argTypes: {
    variant: { control: { type: "inline-radio" }, options: variants },
    size: { control: { type: "inline-radio" }, options: sizes },
    error: { control: "boolean" },
    disabled: { control: "boolean" },
    required: { control: "boolean" },
    fullWidth: { control: "boolean" },
    leadingIcon: { control: false },
    trailingIcon: { control: false },
  },
  args: {
    variant: "outlined",
    size: "md",
    label: "이메일",
    placeholder: "name@openpath.io",
    helperText: "로그인에 사용할 이메일을 입력하세요",
    error: false,
    disabled: false,
    required: false,
    fullWidth: false,
  },
};

export default meta;
type Story = StoryObj<typeof TextField>;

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
    <div style={{ display: "flex", gap: "var(--spacing-04)", alignItems: "flex-start", flexWrap: "wrap" }}>
      {children}
    </div>
  </div>
);

const Stack = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-06)", width: "min(720px, 100%)" }}>
    {children}
  </div>
);

const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
    <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const MailIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="2" />
    <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const EyeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" stroke="currentColor" strokeWidth="2" />
    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
  </svg>
);

// 1. Default
export const Default: Story = {};

// 2. AllVariants
export const AllVariants: Story = {
  render: (args) => (
    <Stack>
      {variants.map((v) => (
        <TextField key={v} {...args} variant={v} label={`${v} variant`} />
      ))}
    </Stack>
  ),
};

// 3. AllSizes
export const AllSizes: Story = {
  render: (args) => (
    <Stack>
      {sizes.map((s) => (
        <TextField key={s} {...args} size={s} label={`Size ${s}`} />
      ))}
    </Stack>
  ),
};

// 4. Matrix — Variant × Size
export const Matrix: Story = {
  render: () => (
    <Stack>
      {variants.map((v) => (
        <Row key={v} label={v}>
          {sizes.map((s) => (
            <TextField
              key={s}
              variant={v}
              size={s}
              label={`${v} / ${s}`}
              placeholder="Type here..."
            />
          ))}
        </Row>
      ))}
    </Stack>
  ),
};

// 5. WithHelperText
export const WithHelperText: Story = {
  args: {
    label: "비밀번호",
    type: "password",
    placeholder: "8자 이상 입력",
    helperText: "영문, 숫자, 특수문자를 혼합한 8자 이상",
  },
};

// 6. ErrorState
export const ErrorState: Story = {
  render: () => (
    <Stack>
      {variants.map((v) => (
        <TextField
          key={v}
          variant={v}
          label="이메일"
          defaultValue="not-an-email"
          error
          errorText="올바른 이메일 형식이 아닙니다"
          leadingIcon={<MailIcon />}
        />
      ))}
    </Stack>
  ),
};

// 7. Disabled
export const Disabled: Story = {
  render: () => (
    <Stack>
      {variants.map((v) => (
        <TextField
          key={v}
          variant={v}
          label="회사명"
          defaultValue="Openpath Inc."
          helperText="계정 발급 후 변경할 수 없습니다"
          disabled
        />
      ))}
    </Stack>
  ),
};

// 8. WithLeadingIcon
export const WithLeadingIcon: Story = {
  args: {
    label: "검색",
    placeholder: "컴포넌트 검색...",
    leadingIcon: <SearchIcon />,
    helperText: undefined,
  },
};

// 9. WithTrailingIcon
export const WithTrailingIcon: Story = {
  args: {
    label: "비밀번호",
    type: "password",
    placeholder: "••••••••",
    trailingIcon: <EyeIcon />,
    helperText: undefined,
  },
};

// 10. WithBothIcons
export const WithBothIcons: Story = {
  args: {
    label: "이메일",
    type: "email",
    placeholder: "name@openpath.io",
    leadingIcon: <MailIcon />,
    trailingIcon: <EyeIcon />,
    helperText: undefined,
  },
};

// 11. Required
export const Required: Story = {
  args: {
    label: "사용자 이름",
    placeholder: "필수 입력",
    required: true,
    helperText: "공백 없이 영문/숫자 2-20자",
  },
};

// 12. FullWidth
export const FullWidth: Story = {
  args: {
    label: "설명",
    placeholder: "한 줄 소개를 적어주세요",
    fullWidth: true,
    helperText: "최대 80자",
  },
  parameters: { layout: "padded" },
  decorators: [
    (StoryFn) => (
      <div style={{ width: "min(720px, 100%)" }}>
        <StoryFn />
      </div>
    ),
  ],
};
