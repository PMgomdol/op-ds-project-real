# /figma [Figma Frame URL]

Figma MCP를 통해 프레임을 읽고 DS 컴포넌트로 코드를 생성합니다.

## 규칙
- 생성된 코드는 반드시 src/components/ 의 기존 컴포넌트를 import해서 사용
- 새로운 일회성 컴포넌트를 만들지 않음
- 하드코딩된 색상/크기 금지
- Figma 프레임의 레이어 구조를 분석하여 적절한 컴포넌트 매핑
