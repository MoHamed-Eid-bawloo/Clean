import { Link } from "react-router-dom";
import logoImg from "@/assets/logo.png";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  imgClassName?: string;
  link?: boolean;
};

export function Logo({ className, imgClassName, link = true }: LogoProps) {
  const image = (
    <img
      src={logoImg}
      alt={`${SITE.brandEn} - ${SITE.name}`}
      className={cn(
        "h-16 w-auto max-w-[300px] object-contain sm:h-20 sm:max-w-[380px] md:h-24 md:max-w-[460px]",
        imgClassName,
      )}
      width={460}
      height={152}
      decoding="async"
    />
  );

  if (!link) {
    return <span className={cn("inline-flex shrink-0", className)}>{image}</span>;
  }

  return (
    <Link
      to="/"
      className={cn(
        "inline-flex shrink-0 items-center rounded-lg transition-opacity hover:opacity-90",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        className,
      )}
      aria-label={`${SITE.name} - الرئيسية`}
    >
      {image}
    </Link>
  );
}
