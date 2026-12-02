"use client";
import { LazyMotion, domAnimation, MotionConfig, m } from "framer-motion";
import type { ReactNode } from "react";

// Scroll reveal: the block rises and fades in once as it enters the viewport.
// `skip` renders it static (use for anything above the fold so LCP isn't delayed). Reduced motion keeps only the fade.
type Tag = "div" | "li" | "section";
export default function Reveal({ as = "div", skip, delay = 0, className, children, ...rest }: { as?: Tag; skip?: boolean; delay?: number; className?: string; children: ReactNode } & Record<`aria-${string}`, string | undefined>) {
  const C = m[as];
  return (
    <LazyMotion features={domAnimation}><MotionConfig reducedMotion="user">
      <C className={className} {...rest}
        initial={skip ? false : { opacity: 0, y: 56, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay }}>
        {children}
      </C>
    </MotionConfig></LazyMotion>
  );
}
