# /token-sync

tokens/ 폴더의 JSON 소스를 기준으로 CSS 변수를 재빌드합니다.

## 실행
npm run build:tokens

## 출력 파일
- src/styles/tokens.css (Light :root)
- src/styles/tokens-dark.css (.dark 오버라이드)
- src/styles/tokens-duotone.css ([data-brand="duotone"] 오버라이드)

## 확인 사항
- 새로운 토큰이 추가되었는지 diff 확인
- 기존 토큰이 삭제되지 않았는지 확인
