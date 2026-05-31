import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}) => {
  const baseClasses =
    "font-inter rounded-sm transition-all duration-300 ease-smooth flex items-center justify-center gap-2 whitespace-nowrap";

  const variantClasses = {
    primary:
      "bg-sage-green text-white hover:bg-forest-dark active:scale-95",
    secondary:
      "bg-charcoal text-white hover:bg-charcoal/80 active:scale-95",
    outline:
      "border border-sage-green text-sage-green hover:bg-sage-green/5 active:scale-95",
  };

  const sizeClasses = {
    sm: "px-4 py-2 text-body-sm",
    md: "px-6 py-3 text-body-base",
    lg: "px-8 py-4 text-body-lg",
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
