"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { MemberCard } from "./member-card"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Member {
  id: string
  name: string
  role: string
  bio: string
  avatar?: string
  cvUrl?: string
  social?: {
    tiktok?: string
    facebook?: string
    instagram?: string
    youtube?: string
  }
}

interface MemberCarouselProps {
  members: Member[]
  autoPlayInterval?: number
}

export function MemberCarousel({ members, autoPlayInterval = 3500 }: MemberCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused || members.length <= 1) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % members.length)
    }, autoPlayInterval)

    return () => clearInterval(interval)
  }, [isPaused, members.length, autoPlayInterval])

  const goToNext = () => setCurrentIndex((prev) => (prev + 1) % members.length)
  const goToPrev = () => setCurrentIndex((prev) => (prev - 1 + members.length) % members.length)
  const goToIndex = (index: number) => setCurrentIndex(index)

  if (members.length === 0) return null

  const getMemberIndex = (offset: number) => (currentIndex + offset + members.length) % members.length
  const prevIndex = getMemberIndex(-1)
  const nextIndex = getMemberIndex(1)

  return (
    <div
      className="relative flex w-full flex-col items-center overflow-hidden py-6"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Carousel Stage */}
      <div className="relative flex h-[500px] w-full max-w-[680px] items-center justify-center [perspective:1200px] [transform-style:preserve-3d]">
        {members.length > 1 && (
          <motion.div
            role="button"
            tabIndex={0}
            aria-label={`View previous member: ${members[prevIndex].name}`}
            className="absolute left-1/2 top-1/2 z-0 hidden w-[270px] -translate-y-1/2 cursor-pointer sm:block"
            animate={{ x: -205, y: "-50%", rotateY: 32, rotateZ: -2, scale: 0.82, opacity: 0.56 }}
            transition={{ type: "spring", stiffness: 130, damping: 20, mass: 0.9 }}
            style={{ marginLeft: -135, transformStyle: "preserve-3d" }}
            onClick={goToPrev}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault()
                goToPrev()
              }
            }}
          >
            <div className="pointer-events-none"><MemberCard member={members[prevIndex]} hoverEffect={false} /></div>
          </motion.div>
        )}

        <motion.div
          key={members[currentIndex].id}
          initial={{ rotateY: currentIndex % 2 === 0 ? -10 : 10, rotateZ: currentIndex % 2 === 0 ? -1 : 1, scale: 0.96, opacity: 0.65 }}
          animate={{ rotateY: 0, rotateZ: 0, scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 150, damping: 22, mass: 0.85 }}
          className="relative z-10 w-full max-w-[330px] px-2 sm:px-0"
          style={{ transformStyle: "preserve-3d" }}
        >
          <MemberCard member={members[currentIndex]} />
        </motion.div>

        {members.length > 1 && (
          <motion.div
            role="button"
            tabIndex={0}
            aria-label={`View next member: ${members[nextIndex].name}`}
            className="absolute left-1/2 top-1/2 z-0 hidden w-[270px] -translate-y-1/2 cursor-pointer sm:block"
            animate={{ x: 205, y: "-50%", rotateY: -32, rotateZ: 2, scale: 0.82, opacity: 0.56 }}
            transition={{ type: "spring", stiffness: 130, damping: 20, mass: 0.9 }}
            style={{ marginLeft: -135, transformStyle: "preserve-3d" }}
            onClick={goToNext}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault()
                goToNext()
              }
            }}
          >
            <div className="pointer-events-none"><MemberCard member={members[nextIndex]} hoverEffect={false} /></div>
          </motion.div>
        )}
      </div>

      {/* Navigation Controls */}
      {members.length > 1 && (
        <div className="mt-4 flex items-center gap-4">
          <Button
            variant="outline"
            size="icon"
            className="h-9 w-9 rounded-full border-white/10 bg-card/70 backdrop-blur hover:border-primary/40 hover:text-primary"
            onClick={goToPrev}
            aria-label="Previous member"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          <div className="flex items-center gap-2">
            {members.map((_, index) => (
              <button
                key={index}
                onClick={() => goToIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "w-8 bg-primary"
                    : "w-2 bg-white/20 hover:bg-primary/50"
                }`}
                aria-label={`Go to member ${index + 1}`}
              />
            ))}
          </div>

          <Button
            variant="outline"
            size="icon"
            className="h-9 w-9 rounded-full border-white/10 bg-card/70 backdrop-blur hover:border-primary/40 hover:text-primary"
            onClick={goToNext}
            aria-label="Next member"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  )
}
