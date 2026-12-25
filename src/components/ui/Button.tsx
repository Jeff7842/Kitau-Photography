import Link from "next/link";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./Icon";

const looks = {
  gold: "bg-gold text-on-gold hover:bg-gold-hover",
  outline: "border-[1.5px] border-text text-text hover:bg-text hover:text-page",
  onPhoto: "border-[1.5px] border-on-photo text-on-photo hover:bg-on-photo hover:text-ink",
};

type Look = {
  look?: keyof typeof looks;
  small?: boolean;
  icon?: IconName;
  className?: string;
};

export function buttonClass({ look = "gold", small, className }: Look) {
  return cn(
    "group/btn inline-flex items-center justify-center gap-2.5 rounded-full font-title text-[0.9375rem] leading-tight font-bold whitespace-nowrap transition-colors duration-200",
    small ? "h-11 px-5" : "h-13.5 px-6 sm:px-7",
    looks[look],
    className,
  );
}

function Label({ icon, children }: { icon?: IconName; children: React.ReactNode }) {
  return (
    <>
      {children}
      {icon && (
        <Icon
          name={icon}
          className={cn(
            "size-5 transition-transform duration-300",
            icon === "arrow" && "group-hover/btn:translate-x-1",
          )}
        />
      )}
    </>
  );
}

/** A link that looks like a button. Outside addresses (WhatsApp, tel:) work too. */
export function ButtonLink({
  href,
  children,
  icon,
  ...style
}: Look & { href: string; children: React.ReactNode }) {
  const className = buttonClass(style);
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        <Label icon={icon}>{children}</Label>
      </Link>
    );
  }
  return (
    <a
      href={href}
      className={className}
      {...(href.startsWith("http") && { target: "_blank", rel: "noopener" })}
    >
      <Label icon={icon}>{children}</Label>
    </a>
  );
}

/** Small bold link with the gold line under it. */
export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  const className =
    "type-label inline-block border-b-2 border-gold pb-0.5 text-[0.9375rem] transition-colors hover:border-text";
  return href.startsWith("/") ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} className={className} target="_blank" rel="noopener">
      {children}
    </a>
  );
}
