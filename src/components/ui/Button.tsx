import type { ComponentProps } from "react";
import StaticLink from "../StaticLink";

type Variant =
  | "primary"
  | "secondary"
  | "outline"
  | "icon"
  | "launcher"
  | "text"
  | "media"
  | "tab";
type Style = { variant?: Variant; className?: string };

function classes(variant: Variant, extra = "") {
  const base = ["primary", "secondary", "outline", "launcher"].includes(variant)
    ? "btn "
    : "";
  return (base + "control control-" + variant + " " + extra).trim();
}

export function Button({
  variant = "outline",
  className,
  loading,
  disabled,
  type = "button",
  ...props
}: ComponentProps<"button"> & Style & { loading?: boolean }) {
  return (
    <button
      type={type}
      className={classes(variant, className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    />
  );
}

export function ButtonLink({
  variant = "outline",
  className,
  ...props
}: ComponentProps<"a"> & Style) {
  return <StaticLink className={classes(variant, className)} {...props} />;
}
