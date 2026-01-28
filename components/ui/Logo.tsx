interface LogoProps {
  className?: string;
  size?: "sm" | "lg";
}

export function Logo({ className = "", size = "sm" }: LogoProps) {
  const sizeClasses = {
    sm: "text-2xl md:text-3xl",
    lg: "text-4xl md:text-6xl",
  };

  return (
    <span
      className={`font-script text-bn-accent ${sizeClasses[size]} ${className}`}
    >
      Burger Nation
    </span>
  );
}
