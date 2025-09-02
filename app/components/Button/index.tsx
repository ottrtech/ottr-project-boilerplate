import React from "react";
import { twMerge } from "tailwind-merge";
import styles from "./index.module.scss";

type ButtonProps = {
  variant?: "primary" | "secondary";
  onClick?: () => void;
  children: React.ReactNode;
};

const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  onClick,
  children,
}) => {
  return (
    <button onClick={onClick} className={twMerge(styles.btn, styles[variant])}>
      {children}
    </button>
  );
};

export default Button;
