import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./index";

const variants = ["filled", "tonal", "outlined", "text", "elevated"] as const;
const sizes = ["sm", "md", "lg"] as const;

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "OPENPATH DS Button — M3 기반 5종 variant × 3종 size. Semantic Token만 참조하며 하드코딩 색상/크기를 사용하지 않습니다.",
      },
    },
  },
  argTypes: {
    variant: {
      control: { type: "inline-radio" },
      options: variants,
      description: "시각적 강조도. filled는 화면당 1개로 제한.",
    },
    size: {
      control: { type: "inline-radio" },
      options: sizes,
      description: "버튼 높이. sm은 시각적 32px, 터치 영역은 48px 유지.",
    },
    disabled: { control: "boolean" },
    loading: { control: "boolean" },
    iconOnly: { control: "boolean" },
    fullWidth: { control: "boolean" },
    leadingIcon: { control: false },
    trailingIcon: { control: false },
  },
  args: {
    children: "Button",
    variant: "filled",
    size: "md",
    disabled: false,
    loading: false,
    iconOnly: false,
    fullWidth: false,
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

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
    <div style={{ display: "flex", gap: "var(--spacing-03)", alignItems: "center", flexWrap: "wrap" }}>
      {children}
    </div>
  </div>
);

const Stack = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-05)" }}>{children}</div>
);

const PlusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
        <Button key={v} {...args} variant={v}>
          {v}
        </Button>
      ))}
    </Row>
  ),
  args: { children: undefined },
};

// 3. AllSizes
export const AllSizes: Story = {
  render: (args) => (
    <Row>
      {sizes.map((s) => (
        <Button key={s} {...args} size={s}>
          Size {s}
        </Button>
      ))}
    </Row>
  ),
};

// 4. Matrix — Variant × Size
export const Matrix: Story = {
  render: () => (
    <Stack>
      {variants.map((v) => (
        <Row key={v} label={v}>
          {sizes.map((s) => (
            <Button key={s} variant={v} size={s}>
              {v} / {s}
            </Button>
          ))}
        </Row>
      ))}
    </Stack>
  ),
};

// 5. Disabled
export const Disabled: Story = {
  render: () => (
    <Row>
      {variants.map((v) => (
        <Button key={v} variant={v} disabled>
          {v}
        </Button>
      ))}
    </Row>
  ),
};

// 6. Loading
export const Loading: Story = {
  render: () => (
    <Row>
      {variants.map((v) => (
        <Button key={v} variant={v} loading>
          {v}
        </Button>
      ))}
    </Row>
  ),
};

// 7. WithLeadingIcon
export const WithLeadingIcon: Story = {
  args: {
    children: "Create",
    leadingIcon: <PlusIcon />,
  },
};

// 8. WithTrailingIcon
export const WithTrailingIcon: Story = {
  args: {
    children: "Continue",
    trailingIcon: <ArrowRightIcon />,
  },
};

// 9. IconOnly
export const IconOnly: Story = {
  render: () => (
    <Row>
      {sizes.map((s) => (
        <Button key={s} size={s} iconOnly aria-label="추가">
          <PlusIcon />
        </Button>
      ))}
    </Row>
  ),
};

// 10. FullWidth
export const FullWidth: Story = {
  args: {
    fullWidth: true,
    children: "Full Width Button",
  },
  parameters: { layout: "padded" },
  decorators: [
    (StoryFn) => (
      <div style={{ width: "min(480px, 100%)" }}>
        <StoryFn />
      </div>
    ),
  ],
};
