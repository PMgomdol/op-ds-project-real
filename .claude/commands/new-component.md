# /new-component [ComponentName]

주어진 이름으로 아래 4개 파일을 생성합니다.

## 생성 파일
1. src/components/[Name]/index.tsx
2. src/components/[Name]/[Name].module.css
3. src/components/[Name]/[Name].stories.tsx
4. src/components/[Name]/[Name].types.ts

## 규칙
- 모든 색상/크기 = CSS 변수만 사용 (하드코딩 금지)
- BEM + op- 접두사 사용
- Semantic 토큰만 참조 (Global 토큰 직접 참조 금지)
- disabled = opacity 금지 → 전용 토큰
- 접근성: aria 속성 포함, 터치 영역 48dp 이상
- Storybook stories에 Controls + addon-a11y 포함
