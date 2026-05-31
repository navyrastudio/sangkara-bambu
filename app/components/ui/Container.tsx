import React from "react";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: "default" | "sm" | "lg";
}

const Container: React.FC<ContainerProps> = ({
  children,
  className = "",
  size = "default",
}) => {
  const sizeClasses = {
    sm: "max-w-2xl",
    default: "max-w-6xl",
    lg: "max-w-7xl",
  };

  return (
    <div className={`mx-auto px-6 md:px-8 ${sizeClasses[size]} ${className}`}>
      {children}
    </div>
  );
};

export default Container;
