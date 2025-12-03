import React, { type ButtonHTMLAttributes, type ReactNode } from "react";

interface ButtonProps {
  onClick?: () => void;
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  href?: string;
  children: ReactNode;
  disabled?: boolean;
  className: string;
}

const Button = (props: ButtonProps) => {
  const {
    type = "button",
    onClick,
    children,
    href,
    disabled,
    className,
  } = props;

  const Component = href ? "a" : "button";

  return (
    <Component
      type={!href ? type : undefined}
      href={href}
      className={`cursor-pointer ${className}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </Component>
  );
};

export default Button;
