"use client"

import { useEffect, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

export function PointerGlow() {
  const [visible, setVisible] = useState(false)
  const [overControl, setOverControl] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const smoothX = useSpring(x, { stiffness: 500, damping: 38, mass: 0.22 })
  const smoothY = useSpring(y, { stiffness: 500, damping: 38, mass: 0.22 })

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)")
    if (!finePointer.matches) return

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return
      x.set(event.clientX)
      y.set(event.clientY)
      setVisible(true)
      setOverControl(Boolean((event.target as HTMLElement | null)?.closest("a, button, input, textarea, select, [role='button']")))
    }
    const leave = () => setVisible(false)

    window.addEventListener("pointermove", move, { passive: true })
    document.documentElement.addEventListener("pointerleave", leave)
    return () => {
      window.removeEventListener("pointermove", move)
      document.documentElement.removeEventListener("pointerleave", leave)
    }
  }, [x, y])

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-glow fixed left-0 top-0 z-[100] rounded-full"
      style={{ left: smoothX, top: smoothY, opacity: visible ? 1 : 0, marginLeft: -15, marginTop: -15 }}
      animate={{ scale: overControl ? 1.65 : 1 }}
      transition={{ type: "spring", stiffness: 360, damping: 26 }}
    />
  )
}
