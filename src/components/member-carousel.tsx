"use client"

import { useEffect, useState } from "react"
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
      <div className="relative flex h-[500px] w-full max-w-[680px] items-center justify-center">
        {members.length > 1 && (
          <div
            className="hidden sm:block absolute left-2 cursor-pointer transition-all duration-500 ease-out"
            style={{ transform: "scale(0.84)", opacity: 0.45, zIndex: 1 }}
            onClick={goToPrev}
          >
            <div className="pointer-events-none w-[270px]">
              <MemberCard member={members[prevIndex]} hoverEffect={false} />
            </div>
          </div>
        )}

        <div
          className="relative z-10 w-full max-w-[330px] px-2 transition-all duration-500 ease-out sm:px-0"
        >
          <MemberCard member={members[currentIndex]} />
        </div>

        {members.length > 1 && (
          <div
            className="hidden sm:block absolute right-2 cursor-pointer transition-all duration-500 ease-out"
            style={{ transform: "scale(0.84)", opacity: 0.45, zIndex: 1 }}
            onClick={goToNext}
          >
            <div className="pointer-events-none w-[270px]">
              <MemberCard member={members[nextIndex]} hoverEffect={false} />
            </div>
          </div>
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
