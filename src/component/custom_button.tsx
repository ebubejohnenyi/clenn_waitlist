import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  title: string;
}
const CustomButton: React.FC<ButtonProps> = ({ title, ...rest }) => {
  return <button {...rest}>{title}</button>;
};
export default CustomButton;
