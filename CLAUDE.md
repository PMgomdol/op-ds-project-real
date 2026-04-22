# OPENPATH DS — Claude Code 프로젝트 컨텍스트

## 프로젝트 개요
OPENPATH + DUOTONE 브랜드의 M3 수준 프로덕션 디자인 시스템.
CSS Custom Properties + CSS Modules 기반. Tailwind 없음.

## Day 1 완성 컴포넌트 (7종)

| Component  | Abbr      | Variants                               | Sizes     |
|------------|-----------|----------------------------------------|-----------|
| Button     | op-btn    | filled/tonal/outlined/text/elevated    | sm/md/lg  |
| TextField  | op-tf     | outlined/filled                        | sm/md/lg  |
| Radio      | op-radio  | -                                      | sm/md/lg  |
| Checkbox   | op-cb     | -                                      | sm/md/lg  |
| Switch     | op-sw     | -                                      | sm/md/lg  |
| Chip       | op-chip   | assist/filter/input/suggestion         | sm/md     |
| Icon       | op-icon   | -                                      | number    |

아이콘: 183개 자동 생성 (src/components/Icon/generated/)

상세 패턴은 docs/COMPONENT_PATTERNS.md 참조.

## DS 원칙 3개
1. Clarity — 사람도 AI도 오해 없이 읽을 수 있어야 한다
2. Scalability — 브랜드·모드·플랫폼이 바뀌어도 시스템은 유지된다
3. Autonomy — 이 DS를 가진 디자이너는 혼자서도 일관된 제품을 만들 수 있다

## OPENPATH 정체성 (Design DNA)

이 DS의 "감각"은 토큰 레이어에 박혀 있어야 한다. 컴포넌트는 DNA를 참조할 뿐, DNA를 정의하지 않는다.

### 1) Shape — Soft Identity (M3보다 한 단계 더 부드럽게)
| Token | M3 기준 | OPENPATH | 쓰임 |
|-------|---------|----------|------|
| `--shape-xs`   | 4px  | **8px**  | Chip, Badge, 작은 input 보조 |
| `--shape-sm`   | 8px  | **12px** | Button, TextField, Checkbox |
| `--shape-md`   | 12px | **16px** | Card (기본), Modal 내부 |
| `--shape-lg`   | 16px | **24px** | Card (강조), Sheet, Dialog |
| `--shape-xl`   | 28px | **32px** | Hero Section, Banner |
| `--shape-full` | 9999 | 9999     | Switch, Avatar, Pill |

원칙: **모든 radius는 M3 대비 +4~8px 더 둥글다**. 각진 UI는 OPENPATH가 아니다.

### 2) Motion — Smooth Signature
- `--motion-standard`:  `cubic-bezier(0.2, 0, 0, 1)` — M3 표준 (호환용, 기본)
- `--motion-openpath`:  `cubic-bezier(0.65, 0, 0.35, 1)` — **OPENPATH 시그니처** (대부분의 상호작용)
- `--motion-emphasized`:`cubic-bezier(0.3, 0, 0.8, 0.15)` — 주의 집중 (성공/에러 피드백)
- `--motion-linear`:    `linear` — 스피너 등 무한 루프

원칙: 일반 hover/press/state 전환은 `--motion-openpath` 를 기본으로, 색상/테마 전환은 `--motion-standard`, 강조 피드백만 `--motion-emphasized`.

### 3) Density — Comfortable (향후 `compact` 모드 도입)
- 기본 density = Comfortable (현재 컴포넌트 모든 크기 이 기준)
- Compact 모드는 Day 2 이후 도입 예정 (터치 영역 48dp 유지하며 시각적 밀도만 낮춤)

### 4) Focus Ring — Brand Halo
- `2px solid var(--color-border-brand)` + `offset 2px` — 공통
- Day 2 이후 `box-shadow: 0 0 0 4px var(--color-brand-alpha-10)` 추가하여 **Brand Halo Glow** 완성 (현재는 Step 1에서 토큰만 선제 추가)

### 5) Typography — Pretendard Variable
- 본문/UI 전용 Pretendard Variable (한/영 모두 자연스러운 시스템 폰트 대체)
- 숫자만 필요할 땐 `font-variant-numeric: tabular-nums`

### 6) Brand Expression
- Openpath = **Trust & Flow** (민트, 차분한 신뢰)
- Duotone = **Energy & Care** (코랄, 따뜻한 에너지)
- 두 브랜드는 같은 DNA를 공유하지만, `--color-brand-*` 와 `--color-brand-alpha-10` 만 달라진다

## 핵심 코딩 규칙 (모든 작업에 적용)
1. 색상·크기 하드코딩 절대 금지 → var(--color-xxx), var(--spacing-xxx) 사용
2. 역할 기반 네이밍 → color/text/default (O) / #29363D (X) / color/N600 (X)
3. Disabled 표현 → opacity 금지 → --color-interactive-disabled, --color-text-disabled 사용
4. BEM + op- 접두사 → .op-btn, .op-btn--filled, .op-btn__label--disabled
5. transition → var(--motion-standard) var(--duration-short) (raw ease 금지)
6. Primary(filled) 버튼 → 화면당 1개만
7. 컴포넌트는 Semantic Token만 참조 → Global Token 직접 참조 금지

## Day 2 이후 신규 컴포넌트 작업

새 컴포넌트는 반드시 docs/COMPONENT_PATTERNS.md 참조.

빠른 참조:
1. 가장 가까운 Day 1 컴포넌트 유형 결정 (Action/Input/Selection/Display)
2. /new-component [이름] [약어] 슬래시 커맨드로 4파일 생성
3. COMPONENT_PATTERNS.md §9 "Day 2 신규 컴포넌트 체크리스트" 따라가기
4. 4가지 테마 조합 (Light/Dark × Openpath/Duotone) 검증

## 토큰 구조 (3단계)
Global Token (팔레트 원시값 M300=#28D7D2)
→ Semantic Token (역할 매핑 color/brand/primary → M300)
→ Component Token (컴포넌트 전용 button/primary/bg → color/brand/primary)

## 브랜드
- Openpath (민트): 메인 M300 #28D7D2
- Duotone (코랄): 메인 D300 #FE6565
- 전환: html에 data-brand="duotone" attribute
- Neutral: N20~N600 (브랜드 무관, 공통)

## 테마
- Light: :root 기본값
- Dark: .dark 클래스
- 4가지 조합: Light/Openpath, Dark/Openpath, Light/Duotone, Dark/Duotone

## 접근성
- 터치 영역 최소 48dp
- Focus ring: 2px solid var(--color-border-brand), offset 2px
- 색상만으로 상태 표현 금지 (아이콘·텍스트 병행)
- Icon 버튼: aria-label 필수
- Filled 버튼 텍스트: var(--color-text-on-brand) = N600
  (White on M300 = 2.1:1 WCAG AA 불통과, 사용 금지)

## 컴포넌트 파일 구조
src/components/[Name]/
├── index.tsx
├── [Name].module.css
├── [Name].stories.tsx
└── [Name].types.ts

## 커스텀 커맨드
- /new-component [이름] [약어] → 4파일 셸 자동 생성
  (COMPONENT_PATTERNS.md 패턴 기반)
- /token-sync → tokens/ → src/styles/tokens*.css 재빌드
- /figma [URL] → Figma 프레임 읽어 컴포넌트 코드 생성
