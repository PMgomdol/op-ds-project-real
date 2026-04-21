# Openpath Design System

OPENPATH + DUOTONE 브랜드의 프로덕션 디자인 시스템입니다.

## 기술 스택

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: CSS Custom Properties + CSS Modules
- **Token Build**: Style Dictionary v5

## 시작하기

```bash
npm install
npm run dev
```

## 토큰 빌드

```bash
npm run build:tokens
```

`tokens/color/*.json` → `src/styles/tokens*.css` 로 변환됩니다.

## 브랜드 전환

```html
<!-- Openpath (기본) -->
<html>

<!-- Duotone -->
<html data-brand="duotone">
```

## 다크 모드

```html
<html class="dark">
```

## 4가지 테마 조합

| 브랜드 | 모드 | 클래스/속성 |
|--------|------|------------|
| Openpath | Light | `<html>` |
| Openpath | Dark | `<html class="dark">` |
| Duotone | Light | `<html data-brand="duotone">` |
| Duotone | Dark | `<html class="dark" data-brand="duotone">` |

## 폴더 구조

```
src/
├── app/              Next.js App Router
├── components/       DS 컴포넌트
├── hooks/            React 훅 (useTheme, useToken)
├── utils/            유틸리티 함수
├── styles/           전역 CSS (토큰 포함)
└── assets/icons/     SVG 아이콘

tokens/
└── color/            디자인 토큰 JSON 소스
```

## 컴포넌트 생성

```bash
# /new-component 커맨드 사용 (Claude Code)
/new-component Button
```
