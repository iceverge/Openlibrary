import { InputHTMLAttributes } from "react";
import styles from "./input.module.css";

type InputProps = InputHTMLAttributes<HTMLInputElement>;
const Input: React.FC<InputProps> = ({ className, ...props }) => {
  return <input className={`${styles.input} ${className ?? ""}`} {...props} />;
};

export default Input;
