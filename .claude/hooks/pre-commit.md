# Pre-commit Hook

커밋 전 자동 실행 작업:
1. npm run build:tokens 실행하여 토큰 CSS가 최신인지 확인
2. TypeScript 컴파일 에러 확인 (npx tsc --noEmit)
3. CSS 변수에 하드코딩된 색상값이 없는지 grep 검사
