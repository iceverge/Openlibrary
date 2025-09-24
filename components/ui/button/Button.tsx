import { ButtonHTMLAttributes } from "react";
import styles from "./button.module.css";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  size?: "sm" | "md" | "lg";
  variant?: "primary" | "secondary" | "danger";
};

const Button: React.FC<ButtonProps> = ({
  size = "md",
  variant = "primary",
  children,
  className,
  ...props
}) => {
  return (
    <button
      className={`
        ${styles.button} 
        ${styles[`button${size.charAt(0).toUpperCase() + size.slice(1)}`]} 
        ${
          styles[`button${variant.charAt(0).toUpperCase() + variant.slice(1)}`]
        } 
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
