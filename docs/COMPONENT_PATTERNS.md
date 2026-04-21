# OPENPATH DS — Component Patterns

> Day 1 파일럿에서 검증된 7개 컴포넌트의 공통 패턴 레퍼런스.
> 이 문서는 **CLAUDE.md**의 핵심 규칙을 컴포넌트 차원에서 구현한 실제 사례이자,
> Day 2 이후 모든 신규 컴포넌트 작업의 1차 참조 가이드입니다.

CLAUDE.md가 "원칙과 규칙"이라면, 이 문서는 **"구현 레퍼런스"** 입니다.
CLAUDE.md에 이미 있는 규칙은 중복 서술하지 않고 cross-reference로 연결합니다.

## 관련 문서

- [CLAUDE.md](../CLAUDE.md) — DS 3원칙, 핵심 코딩 규칙, 토큰 3단계 구조, 브랜드/테마
- [tokens/](../tokens/) — Style Dictionary 토큰 소스 (DTCG 포맷)
- [src/styles/tokens.css](../src/styles/tokens.css) — 빌드된 CSS Custom Properties

## Table of Contents

1. [파일 구조](#1-파일-구조)
2. [네이밍 컨벤션 (약어 사전)](#2-네이밍-컨벤션-약어-사전)
3. [Props 표준](#3-props-표준)
4. [공통 Element & Modifier](#4-공통-element--modifier)
5. [컴포넌트 유형별 레퍼런스](#5-컴포넌트-유형별-레퍼런스)
6. [Storybook 스토리 표준](#6-storybook-스토리-표준)
7. [접근성 패턴](#7-접근성-패턴)
8. [하드코딩 허용 예외 (참고)](#8-하드코딩-허용-예외-참고)
9. [Day 2 신규 컴포넌트 체크리스트](#9-day-2-신규-컴포넌트-체크리스트)

---

## 1. 파일 구조

> CLAUDE.md "컴포넌트 파일 구조" 섹션 참조.

모든 UI 컴포넌트는 `src/components/[ComponentName]/` 하위에 **정확히 4개 파일**로 구성됩니다.

```
src/components/[ComponentName]/
├── index.tsx                    # React 컴포넌트 구현 (기본값 할당)
├── [ComponentName].module.css   # BEM 기반 스타일
├── [ComponentName].stories.tsx  # Storybook 스토리
└── [ComponentName].types.ts     # TypeScript Props 정의 (기본값 없음)
```

### 1.1 파일별 단일 책임

| 파일 | 책임 | 포함 금지 |
|------|------|-----------|
| `index.tsx` | React 로직, JSX, 기본값 할당 | 타입 인터페이스 정의, 인라인 스타일 |
| `.module.css` | 스타일만 (토큰 참조) | 하드코딩 값 (§8 예외 제외) |
| `.stories.tsx` | Storybook 스토리 + 시각 예시 | 실제 앱 로직 |
| `.types.ts` | Props 인터페이스, 유니온 타입 | 구현 코드, 기본값 |

### 1.2 폴더별 역할 (프로젝트 전체 구조)

```
src/
├── components/   ← UI 컴포넌트만 (공개 DS의 얼굴)
├── providers/    ← Context Provider (UI 없음, 테마/브랜드 전환 등)
├── devtools/     ← 내부 개발 도구 (DS 외부 export 금지)
├── hooks/        ← 재사용 Hook
├── utils/        ← 유틸 함수
└── styles/       ← 빌드된 tokens.css 등
```

### 1.3 커스텀 커맨드

`/new-component [ComponentName]` → 위 4파일 셸을 한 번에 생성. Day 2에서 새 컴포넌트는 반드시 이 커맨드로 시작합니다.

---

## 2. 네이밍 컨벤션 (약어 사전)

> CLAUDE.md 핵심 코딩 규칙 #4 "BEM + op- 접두사"의 구체화.

### 2.1 확정 약어 사전

| Component | Abbreviation | 선택 이유 |
|-----------|--------------|-----------|
| Button    | `op-btn`     | 5자 이상 축약 |
| TextField | `op-tf`      | 5자 이상 축약 |
| Radio     | `op-radio`   | 5자 이하 풀네임 |
| Checkbox  | `op-cb`      | 5자 이상 축약 (checkbox 8자) |
| Switch    | `op-sw`      | 5자 이상 축약 |
| Chip      | `op-chip`    | 5자 이하 풀네임 |
| Icon      | `op-icon`    | 의미 명확성 위해 풀네임 |

**원칙:**
- 5자 이하 또는 의미상 명확 → 풀네임 유지
- 5자 이상 → 2자 축약 (`btn`, `tf`, `cb`, `sw`)
- 다른 컴포넌트 약어와 충돌 없어야 함

Day 2에서 새 컴포넌트 추가 시 이 표를 먼저 갱신하고, 충돌 여부를 확인한 뒤 구현을 시작합니다.

### 2.2 BEM 패턴

```
Block:              .op-[abbr]
Element:            .op-[abbr]__[element]
Modifier:           .op-[abbr]--[modifier]
Element + Modifier: .op-[abbr]__[element]--[state]
```

**실제 예시 (Button):**

```css
.op-btn                /* Block */
.op-btn__label         /* Element */
.op-btn__icon          /* Element */
.op-btn__spinner       /* Element */
.op-btn--filled        /* Modifier (variant) */
.op-btn--sm            /* Modifier (size) */
.op-btn--disabled      /* Modifier (state) */
.op-btn--loading       /* Modifier (state) */
.op-btn--full-width    /* Modifier (layout) */
```

한 class에 두 개의 modifier를 섞지 마세요. `--filled-sm` ❌ → `.op-btn--filled` + `.op-btn--sm` 독립 class 2개 ✅. 조합은 JSX의 `cn()` 헬퍼에서 처리합니다.

---

## 3. Props 표준

### 3.1 공통 타입 정의 패턴

```ts
// ✅ 올바른 패턴 — Day 1 7개 컴포넌트 모두 준수
import type React from "react";

export type ButtonVariant = "filled" | "tonal" | "outlined" | "text" | "elevated";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  // optional 선언만, default는 index.tsx에서
}
```

```tsx
// 기본값은 구현부에서만 설정
export function Button({
  variant = "filled",
  size = "md",
  loading = false,
  ...rest
}: ButtonProps) { /* ... */ }
```

**이유:** 타입은 계약, 기본값은 구현 세부사항. TS 인터페이스는 기본값을 지원하지 않으므로 한 곳(`index.tsx`)에서만 관리합니다.

**native `size` 충돌 처리** — TextField/Radio/Checkbox/Switch처럼 `<input>`을 감싸는 경우 native `size`(숫자) 속성과 충돌하므로 `Omit`으로 제거:

```ts
export interface TextFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  size?: TextFieldSize; // DS의 'sm' | 'md' | 'lg'로 재정의
}
```

### 3.2 Size

```ts
type Size = 'sm' | 'md' | 'lg'; // 기본값 'md'
```

**예외 정책 (의도된 것):**
- **Chip**: `'sm' | 'md'` — M3 스펙에 `lg` 없음
- **Icon**: `number` — 픽셀 단위 직접 전달 (부모 타이포그래피와 결합하는 무단계 크기 필요)

### 3.3 공통 Boolean Props

| Prop | 적용 컴포넌트 |
|------|---------------|
| `disabled` | 전 컴포넌트 |
| `loading` | Button 전용 |
| `fullWidth` | Button, TextField |
| `error` | TextField 전용 |
| `selected` | Chip 전용 |
| `indeterminate` | Checkbox 전용 |

### 3.4 공통 텍스트 Props

| Prop | 적용 컴포넌트 |
|------|---------------|
| `label` | TextField, Radio, Checkbox, Switch, Icon |
| `helperText` | TextField, Radio, Checkbox, Switch |
| `errorText` | TextField 전용 |

### 3.5 아이콘 Props (M3 표준)

```ts
// ✅ 표준 (RTL 대응, 접근성 표준)
leadingIcon?: React.ReactNode;
trailingIcon?: React.ReactNode;

// ❌ 금지 (RTL 미지원)
// leftIcon, rightIcon
```

**적용 컴포넌트:** Button, TextField, Chip.
Day 1 최종 점검에서 Button의 `leftIcon`/`rightIcon`을 표준명으로 마이그레이션 완료.

### 3.6 이벤트 Props

native HTML 속성 상속을 통한 **자동 일관성**:
- `onChange`, `onClick`, `onFocus`, `onBlur` — `HTMLAttributes` 상속으로 자동 제공
- 커스텀 이벤트는 `on[Event]` camelCase: Chip의 `onDelete`

---

## 4. 공통 Element & Modifier

여러 컴포넌트에서 공유되는 element/modifier의 일관성.
Day 2 컴포넌트의 element 네이밍은 이 표를 먼저 참고해 결정합니다.

### 4.1 공통 Element

| Element | 용도 | 사용처 |
|---------|------|--------|
| `__label` | 텍스트 라벨 | Button, TextField, Radio, Checkbox, Switch, Chip |
| `__input` | native input 래퍼 | TextField, Radio, Checkbox, Switch |
| `__icon` | 아이콘 슬롯 | Button, TextField, Chip |
| `__helper` | 보조 텍스트 | TextField, Radio, Checkbox, Switch |
| `__content` | label + helper 묶음 | Radio, Checkbox, Switch |
| `__error` | 에러 메시지 | TextField (도메인 전용) |

### 4.2 공통 Modifier

| Modifier | 용도 | 사용처 |
|----------|------|--------|
| `--sm` / `--md` / `--lg` | size variant | Button, TextField, Radio, Checkbox, Switch |
| `--sm` / `--md` | size variant | Chip (M3 스펙 — lg 없음) |
| `--disabled` | 비활성 상태 | 전 컴포넌트 |
| `--full-width` | 전체 너비 | Button, TextField |
| `--error` | 에러 상태 | TextField (도메인) |
| `--loading` | 로딩 상태 | Button (도메인) |
| `--selected` | 선택 상태 | Chip (도메인) |

---

## 5. 컴포넌트 유형별 레퍼런스

Day 1에서 완성된 7개 컴포넌트의 유형 분류.
새 컴포넌트를 만들 때 **가장 가까운 유형**을 참고하세요.

### 5.1 Action 유형 (Button 참고)

**특징:**
- 클릭 가능한 모든 트리거
- `loading` 상태 지원
- 아이콘 옵션: `leadingIcon` / `trailingIcon` / `iconOnly`

**코어 CSS 패턴** (Button에서 발췌):

```css
.op-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-02);
  transition:
    background-color var(--duration-short) var(--motion-standard),
    color var(--duration-short) var(--motion-standard);
  cursor: pointer;
}

.op-btn:disabled,
.op-btn--disabled {
  color: var(--color-text-disabled);
  background: var(--color-interactive-disabled);
  cursor: not-allowed;
}

.op-btn__spinner {
  animation: op-btn-spin var(--duration-long) var(--motion-linear) infinite;
}
```

**파생 후보 (Day 2):** IconButton, FAB, SegmentedButton.

### 5.2 Input 유형 (TextField 참고)

**특징:**
- `label` + `helperText` + `errorText` 수직 구조
- `error` 상태 시각화 (`aria-invalid` 자동 부여)
- `focus-visible` 링 필수

**구조:**

```tsx
<div className="op-tf">
  {label && <label className="op-tf__label">{label}</label>}
  <div className="op-tf__field">
    {leadingIcon && <span className="op-tf__icon">{leadingIcon}</span>}
    <input className="op-tf__input" aria-invalid={error} {...} />
    {trailingIcon && <span className="op-tf__icon">{trailingIcon}</span>}
  </div>
  {helperText && !error && (
    <span className="op-tf__helper">{helperText}</span>
  )}
  {errorText && error && (
    <span className="op-tf__error">{errorText}</span>
  )}
</div>
```

**파생 후보 (Day 2):** Textarea, Select, SearchField, NumberField.

### 5.3 Selection 유형 (Radio / Checkbox / Switch 참고)

**특징:**
- native `<input>` 시각적으로 숨김 (`width: 0; height: 0; opacity: 0`) + 커스텀 시각화
- `__content` 래퍼로 `label` + `helperText` 묶음 (3개 모두 동일 구조)
- 터치 영역 48dp 확보 (`::after` pseudo-element 또는 `min-height`)

**공통 구조 (Radio 예시):**

```tsx
<label className="op-radio">
  <input type="radio" className="op-radio__input" aria-describedby={helperId} />
  <span className="op-radio__circle">
    <span className="op-radio__dot" />
  </span>
  <span className="op-radio__content">
    {label && <span className="op-radio__label">{label}</span>}
    {helperText && (
      <span id={helperId} className="op-radio__helper">{helperText}</span>
    )}
  </span>
</label>
```

**파생 후보 (Day 2):** ToggleButton, SegmentedControl.

### 5.4 Display 유형 (Chip / Icon 참고)

**특징:**
- 표시 전용 (Chip은 경량 인터랙션 포함)
- `currentColor` 상속 패턴으로 부모 색상 자동 반영
- 최소 props 유지

**Icon 핵심 패턴:**

```tsx
// currentColor 상속으로 부모 색상을 자동으로 따라감
<svg
  width={size}
  height={size}
  fill={color ?? "currentColor"}
  aria-hidden={label ? undefined : true}
  role={label ? "img" : undefined}
  aria-label={label}
>
  {/* paths */}
</svg>
```

**파생 후보 (Day 2):** Badge, Avatar, Tag, Divider.

---

## 6. Storybook 스토리 표준

### 6.1 공통 스토리 (모든 컴포넌트 필수)

| 스토리 | 내용 |
|--------|------|
| `Default` | 기본 사용법 (기본값만) |
| `AllVariants` | variant 있으면 전부 나열 |
| `AllSizes` | sm/md/lg 나열 |
| `Disabled` | disabled 상태 |

variant가 없는 컴포넌트(Radio / Checkbox / Switch)는 `AllVariants` 생략.

### 6.2 도메인 스토리 (컴포넌트별)

| 컴포넌트 | 추가 스토리 |
|----------|-------------|
| Button | Loading, WithLeadingIcon, WithTrailingIcon, IconOnly, FullWidth |
| TextField | WithLabel, WithHelperText, WithError, WithLeadingIcon, WithTrailingIcon, FullWidth |
| Radio | WithLabel, WithHelperText, RadioGroup |
| Checkbox | WithLabel, WithHelperText, Indeterminate |
| Switch | WithLabel, WithHelperText, LabelLeft |
| Chip | FilterChipGroup, InputChipGroup, WithLeadingIcon, Selected |
| Icon | Catalog, AllSizes, ColorVariants, WithAccessibility |

### 6.3 스토리 작성 패턴

```tsx
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ComponentName } from "./";

const meta: Meta<typeof ComponentName> = {
  title: "Components/ComponentName",
  component: ComponentName,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  argTypes: {
    size: { control: { type: "inline-radio" }, options: ["sm", "md", "lg"] },
    disabled: { control: "boolean" },
  },
  args: { size: "md" },
};

export default meta;
type Story = StoryObj<typeof ComponentName>;

export const Default: Story = {};
```

### 6.4 4가지 테마 조합 검증 필수

> CLAUDE.md "브랜드" / "테마" 섹션 참조.

모든 컴포넌트는 아래 4조합에서 정상 렌더링되어야 합니다:

- Light / Openpath
- Light / Duotone
- Dark / Openpath
- Dark / Duotone

Storybook toolbar에서 brand·theme를 전환해 시각 회귀 테스트를 수행합니다.

---

## 7. 접근성 패턴

> CLAUDE.md "접근성" 섹션 + Day 1 실제 구현 사례.

### 7.1 Focus-visible 필수 패턴

```css
.op-[component]:focus-visible {
  outline: 2px solid var(--color-border-brand);
  outline-offset: 2px;
}
```

- `:focus-visible` 사용 (마우스 클릭 시 링 제거)
- 두께 2px, offset 2px (일관)
- 색상은 `--color-border-brand` (브랜드 전환 자동 반영)

### 7.2 ARIA 속성 자동 연결 패턴

```tsx
// Radio / Checkbox / Switch의 helperText 자동 연결
const reactId = React.useId();
const inputId = id ?? `op-cb-${reactId}`;
const helperId = `${inputId}-helper`;

<input
  id={inputId}
  aria-describedby={helperText ? helperId : undefined}
  aria-disabled={disabled || undefined}
  disabled={disabled}
/>
{helperText && (
  <span id={helperId} className="op-cb__helper">
    {helperText}
  </span>
)}
```

**상태별 aria 매핑:**

| 상태 | 속성 |
|------|------|
| `disabled` | `aria-disabled={disabled \|\| undefined}` + native `disabled` |
| `loading` (Button) | `aria-busy={loading \|\| undefined}` |
| `error` (TextField) | `aria-invalid={error \|\| undefined}` |
| `helperText` / `errorText` | `aria-describedby={helperId}` |
| Switch | `role="switch"` |

### 7.3 Icon 접근성 패턴

```tsx
// 장식용 (aria-hidden 자동)
<Icon name="heart" />

// 의미 있는 아이콘
<Icon name="delete" label="삭제" />
// → role="img" + aria-label 자동 부여

// 아이콘 전용 버튼
<Button iconOnly aria-label="삭제">
  <Icon name="delete" />
</Button>
```

Button은 `iconOnly=true`인데 `aria-label`이 없으면 개발 모드 콘솔 경고를 띄웁니다.

### 7.4 터치 영역 확보 (48dp)

Selection Controls는 시각 크기(16–24px)보다 큰 터치 영역이 필요합니다.

```css
/* pseudo-element로 터치 영역 확장 */
.op-radio {
  position: relative;
}
.op-radio::after {
  content: '';
  position: absolute;
  inset: -12px; /* 24px(시각) + 24px(여유) = 48px 터치 */
}

/* 또는 min-height로 확보 */
.op-sw {
  min-height: var(--touch-target-min); /* 3rem = 48px */
  padding-block: var(--spacing-02);
}
```

### 7.5 키보드 조작

| 컴포넌트 | 키 | 동작 |
|----------|----|----|
| Button | Enter / Space | 활성화 |
| Checkbox / Radio | Space | 토글 |
| Switch | Space | 토글 |
| Chip (input variant) | Backspace | 삭제 트리거 (선택) |
| 전체 | Tab / Shift+Tab | 포커스 이동 |

`<div onClick>`으로 버튼을 만들지 마세요. 항상 semantic HTML(`<button>`, `<input>`, `<label>`)을 기반으로 합니다.

---

## 8. 하드코딩 허용 예외 (참고)

> CLAUDE.md 핵심 코딩 규칙 #1 "색상·크기 하드코딩 절대 금지"의 예외 목록.

아래 패턴은 기술적으로 하드코딩이지만 **의도적이라 허용**됩니다. 시스템 토큰화가 의미 없거나 불가능한 값들입니다.

### 8.1 허용 카테고리

| 카테고리 | 예시 | 이유 |
|----------|------|------|
| 테두리 두께 | `1px`, `2px` | border/outline 기본 단위, 브랜드 불변 |
| 시맨틱 reset | `line-height: 0` / `1`, `min-width: 0` | 레이아웃 수정 목적 |
| 위치 값 | `inset: 0`, `translate(-50%, -50%)`, `100%` | 중앙정렬·absolute fill 관용구 |
| font-relative | `1em`, `-0.5em` | 문맥 결합 (Button 스피너 등) |
| inherit | `font-family: inherit`, `font-size: inherit` | 부모 상속 (TextField input 등) |
| SVG 고유 | `stroke-width: 2.5` | 기하학 속성, 디자인 토큰 아님 |
| 특수 키워드 | `transparent`, `currentColor`, `auto` | CSS 키워드, 의미 명확 |

### 8.2 금지 카테고리 (재확인)

- HEX / RGB / HSL 색상 직접 값
- 3px 이상 임의 px (padding, margin, gap, width 등)
- 폰트 패밀리 / 크기 / 굵기 직접 지정
- duration 직접 값 (`200ms`, `0.2s` 등)
- timing function 직접 값 (`ease`, `ease-in-out`, `linear` 등 — `var(--motion-*)` 사용)
- `box-shadow` 직접 값

### 8.3 Disabled 처리 (재강조)

> CLAUDE.md 핵심 코딩 규칙 #3 참조.

`opacity: 0.5` 금지. 전용 시맨틱 토큰 사용:

```css
/* ❌ */
.op-btn--disabled { opacity: 0.5; }

/* ✅ */
.op-btn--disabled {
  color: var(--color-text-disabled);
  background: var(--color-interactive-disabled);
  cursor: not-allowed;
}
```

---

## 9. Day 2 신규 컴포넌트 체크리스트

새 컴포넌트를 만들 때 아래 순서로 작업합니다.

### A. 준비 단계

- [ ] 가장 가까운 유형 파악 (Action / Input / Selection / Display) — §5 참조
- [ ] 참고할 Day 1 컴포넌트 결정 (Button / TextField / Radio / Chip 등)
- [ ] 약어 결정 — §2.1 표에 추가, 기존 약어와 충돌 없어야 함
- [ ] 필요한 토큰 목록 정리, 누락 시 `tokens/` 먼저 확장

### B. 파일 생성

- [ ] `/new-component [Name]` 커맨드 실행
- [ ] `src/components/[Name]/index.tsx`
- [ ] `src/components/[Name]/[Name].module.css`
- [ ] `src/components/[Name]/[Name].stories.tsx`
- [ ] `src/components/[Name]/[Name].types.ts`

### C. Props 정의

- [ ] 가능하면 `React.*HTMLAttributes<*>` 상속
- [ ] native `size` 충돌 시 `Omit<*, "size">`
- [ ] size 있으면 `'sm' | 'md' | 'lg'` (예외는 문서에 명시)
- [ ] variant 있으면 명확한 type union
- [ ] `leadingIcon`/`trailingIcon` 사용 (`left/right` 금지)
- [ ] `helperText` / `label` 네이밍 일관성
- [ ] 기본값은 `index.tsx` destructure에서만 설정

### D. 스타일링

- [ ] BEM + `op-` 접두사
- [ ] 모든 색상 `var(--color-*)`
- [ ] 모든 크기 `var(--spacing-*)` / `var(--shape-*)`
- [ ] 모든 타이포 `var(--typography-*)`
- [ ] 모든 motion `var(--motion-*)` / `var(--duration-*)`
- [ ] disabled 시 전용 토큰 (opacity 금지)
- [ ] `:focus-visible` 스타일
- [ ] Global Token(팔레트) 직접 참조 금지 — Semantic Token만

### E. 접근성

- [ ] 필요한 aria 속성 (§7.2 표)
- [ ] 키보드 조작 (§7.5 표)
- [ ] 터치 영역 48dp (Selection/Action 필수)
- [ ] 색상만으로 상태 표현 금지 (아이콘·텍스트 병행)
- [ ] semantic HTML 사용 (`<button>`, `<input>`, `<label>`)

### F. Storybook

- [ ] 공통 스토리 4종 (Default / AllVariants / AllSizes / Disabled)
- [ ] 도메인 스토리 추가 (§6.2 참고)
- [ ] 4가지 테마 조합(Light·Dark × Openpath·Duotone) 렌더링 확인

### G. 검증

```bash
npm run type-check          # TypeScript 0 errors
npm run build:tokens        # 토큰 빌드 정상
npm run storybook           # Storybook 정상 구동
```

- [ ] `npm run type-check` 통과
- [ ] 하드코딩 재검사: `grep -rn "#[0-9a-fA-F]\{3,6\}" src/components/[Name]` → 0건
- [ ] 하드코딩 timing 재검사: `grep -rn "\b\(ease\|ease-in\|ease-out\|linear\)\b" src/components/[Name]/*.module.css` → 0건 (var만 허용)
- [ ] Storybook Accessibility 탭 violations 0건
- [ ] 4가지 테마 조합 스크린샷 확인

---

모든 Day 2 신규 컴포넌트는 이 문서의 9개 섹션을 순서대로 통과해야 merge 가능합니다.
문서 규칙을 어겨야 하는 합당한 이유가 있다면, 먼저 이 문서 또는 CLAUDE.md에 예외 조항을 추가한 뒤 구현하세요.
