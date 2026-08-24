import Image from "next/image";
import Link from "next/link";

const LOGO_WIDTH = 400;
const LOGO_HEIGHT = 500;

const sizes = {
  xs: "h-10 w-auto",
  sm: "h-14 w-auto",
  md: "h-28 w-auto",
  lg: "h-44 w-auto",
  xl: "h-64 w-auto md:h-72",
} as const;

type WarqLogoSize = keyof typeof sizes;

interface WarqLogoProps {
  size?: WarqLogoSize;
  linked?: boolean;
  priority?: boolean;
  className?: string;
}

export default function WarqLogo({
  size = "md",
  linked = false,
  priority = false,
  className = "",
}: WarqLogoProps) {
  const image = (
    <Image
      src="/warq-logo.png"
      alt="WARQ — Yousuf Ahmed Bukhari"
      width={LOGO_WIDTH}
      height={LOGO_HEIGHT}
      priority={priority}
      className={`object-contain ${sizes[size]} ${className}`}
    />
  );

  if (linked) {
    return (
      <Link
        href="/"
        className="inline-block transition-opacity hover:opacity-90"
      >
        {image}
      </Link>
    );
  }

  return image;
}
