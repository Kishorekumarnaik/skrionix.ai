import Image from "next/image";
import Link from "next/link";

interface SkrionixLogoProps {
  variant?: "light" | "dark";
  className?: string;
  priority?: boolean;
  href?: string | null;
}

/**
 * Official Skrionix wordmark (reference image supplied by the brand).
 * `light`  -> black wordmark + teal gradient X, for white / pale surfaces
 * `dark`   -> pure white wordmark + teal gradient X, for petrol / night surfaces
 */
export function SkrionixLogo({
  variant = "light",
  className = "h-7 w-auto sm:h-8",
  priority = false,
  href = "/",
}: SkrionixLogoProps) {
  const src =
    variant === "dark"
      ? "/images/skrionix-logo-dark.png"
      : "/images/skrionix-logo.png";

  const img = (
    <Image
      src={src}
      alt="SKRIONIX AI"
      width={1065}
      height={110}
      priority={priority}
      className={`${className} select-none`}
      style={{ width: "auto" }}
    />
  );

  if (!href) return img;

  return (
    <Link
      href={href}
      aria-label="Skrionix AI Home"
      className="group relative inline-flex shrink-0 items-center focus:outline-none"
    >
      <span className="pointer-events-none absolute -inset-x-3 -inset-y-2 rounded-xl bg-[#00E5DF]/0 blur-md transition-all duration-500 group-hover:bg-[#00E5DF]/18" />
      <span className="relative transition-transform duration-500 group-hover:scale-[1.02]">
        {img}
      </span>
    </Link>
  );
}
