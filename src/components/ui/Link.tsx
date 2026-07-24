import NextLink from "next/link";
import type { ComponentProps } from "react";

type LinkProps = ComponentProps<typeof NextLink>;

export function Link({ className, ...props }: LinkProps) {
  return (
    <NextLink
      {...props}
      className={`transition-colors duration-200 ${className || ""}`}
    />
  );
}
