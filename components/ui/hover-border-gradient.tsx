"use client";

import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * HoverBorderGradient
 * A thin conic-gradient border that gently animates around its container.
 *
 * Props:
 *  - as: element type (default "div")
 *  - duration: seconds for one full loop (default 1s)
 *  - clockwise: animation direction
 *  - containerClassName: classes for outer wrapper (should include rounded-* to clip)
 *  - className: classes for inner content wrapper
 */
export function HoverBorderGradient({
  children,
  containerClassName,
  className,
  as: Tag = "div",
  duration = 1,
  clockwise = true,
  ...props
}: React.PropsWithChildren<{
  as?: React.ElementType;
  containerClassName?: string;
  className?: string;
  duration?: number;
  clockwise?: boolean;
}> & React.HTMLAttributes<HTMLElement>) {
  type Direction = "TOP" | "LEFT" | "BOTTOM" | "RIGHT";
  const [hovered, setHovered] = useState(false);
  const [dir, setDir] = useState<Direction>("TOP");

  // rotate direction while not hovered for subtle motion
  useEffect(() => {
    if (hovered) return;
    const dirs: Direction[] = ["TOP", "LEFT", "BOTTOM", "RIGHT"];
    const id = setInterval(() => {
      setDir((prev) => {
        const i = dirs.indexOf(prev);
        return clockwise ? dirs[(i + dirs.length - 1) % dirs.length] : dirs[(i + 1) % dirs.length];
      });
    }, duration * 1000);
    return () => clearInterval(id);
  }, [hovered, duration, clockwise]);

  const map: Record<Direction, string> = {
    TOP: "radial-gradient(30% 60% at 50% 0%,white 0%,transparent 100%)",
    BOTTOM: "radial-gradient(30% 60% at 50% 100%,white 0%,transparent 100%)",
    LEFT: "radial-gradient(25% 55% at 0% 50%,white 0%,transparent 100%)",
    RIGHT: "radial-gradient(25% 55% at 100% 50%,white 0%,transparent 100%)",
  };
  const highlight =
    "radial-gradient(85% 200% at 50% 50%,#60a5fa 0%,#3b82f6 50%,transparent 100%)";

  return (
    <Tag
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "relative flex items-center justify-center overflow-visible p-px transition-colors duration-500",
        containerClassName,
      )}
      {...props}
    >
      {/* INNER WRAPPER */}
      <div className={cn("relative z-10 flex items-center justify-center", className)}>{children}</div>

      {/* BORDER LAYER */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0 rounded-[inherit]"
        style={{ filter: "blur(6px)" }}
        initial={{ background: map[dir] }}
        animate={{ background: hovered ? [map[dir], highlight] : map[dir] }}
        transition={{ ease: "linear", duration }}
      />
      {/* MASK to create thin ring */}
      <div className="pointer-events-none absolute inset-[1px] rounded-[inherit] bg-transparent" />
    </Tag>
  );
}
