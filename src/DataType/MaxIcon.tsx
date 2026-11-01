import type { IconBaseProps, IconType } from 'react-icons';

// Явно типизируем компонент как IconType
export const MaxIcon: IconType = ({ size = 24, color = '#471AFF', ...props }: IconBaseProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://w3.org"
      {...props}
    >
      <path
        d="M12 2C6.48 2 2 6.48 2 12C2 14.76 3.12 17.26 4.93 19.07L4 22L6.93 21.07C8.74 22.88 11.24 24 12 24C17.52 24 22 19.52 22 12C22 6.48 17.52 2 12 2Z"
        fill={color}
      />
    </svg>
  );
};