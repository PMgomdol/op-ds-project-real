export interface SvgIconProps {
  size?: number;
  color?: string;
  className?: string;
}

export interface IconProps extends SvgIconProps {
  /** 아이콘 이름 (generate:icons 실행 후 PascalCase 컴포넌트명) */
  name: string;
  /** 접근 가능한 레이블 — icon-only 버튼 등에 필수 */
  label?: string;
}
