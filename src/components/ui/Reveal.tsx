"use client";

import {
  createElement,
  type ComponentPropsWithoutRef,
  type ElementType,
  type ReactNode,
  type CSSProperties,
} from "react";
import { useReveal } from "@/hooks/useReveal";

type RevealProps<T extends ElementType> = {
  as?: T;
  step?: number;
  className?: string;
  children?: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

export function Reveal<T extends ElementType = "div">({
  as,
  step = 0,
  className,
  children,
  ...rest
}: RevealProps<T>) {
  const ref = useReveal();
  const Component = (as ?? "div") as ElementType;

  return createElement(
    Component,
    { ...rest, ref, className, style: { "--reveal-step": step } as CSSProperties },
    children,
  );
}
