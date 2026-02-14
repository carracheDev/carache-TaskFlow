"use client"

import * as React from "react"
import { motion, useInView } from "framer-motion"
import { useRef } from "react"

type ScrollRevealProps = {
  children: React.ReactNode
  className?: string
  threshold?: number
  once?: boolean
  delay?: number
}

const defaultVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (custom = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: custom, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function ScrollReveal({
  children,
  className,
  threshold = 0.2,
  once = true,
  delay = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const inView = useInView(ref, { amount: threshold, once })

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      custom={delay}
      variants={defaultVariants as any}
    >
      {children}
    </motion.div>
  )
}
