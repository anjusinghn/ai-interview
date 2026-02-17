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
