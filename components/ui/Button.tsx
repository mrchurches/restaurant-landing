import Link from "next/link";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  href?: string;
  className?: string;
}

export function Button({
  children,
  variant = "primary",
  href,
  className = "",
}: ButtonProps) {
  const baseStyles =
    "inline-block px-8 py-3.5 rounded-sm transition-all duration-200 font-medium text-center";

  const variantStyles = {
    primary: "bg-bn-accent text-bn-dark hover:bg-bn-accent-hover",
    secondary:
      "border-2 border-bn-light text-bn-light hover:bg-bn-light hover:text-bn-dark",
  };

  const combinedStyles = `${baseStyles} ${variantStyles[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedStyles}>
        {children}
      </Link>
    );
  }

  return <button className={combinedStyles}>{children}</button>;
}
