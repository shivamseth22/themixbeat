import Link from "next/link";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

const base =
  "inline-flex items-center justify-center rounded-full px-8 py-3.5 text-base font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2";

const variants = {
  primary:
    "bg-amber-500 text-white shadow-lg shadow-amber-500/20 hover:bg-amber-600 focus:ring-amber-500 focus:ring-offset-white",
  secondary:
    "border-2 border-slate-300 bg-white text-slate-700 hover:border-amber-500 hover:text-amber-600 focus:ring-amber-500 focus:ring-offset-white",
};

export default function Button({ href, children, variant = "primary", className = "" }: ButtonProps) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}
