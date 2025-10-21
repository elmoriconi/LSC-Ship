import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import React from "react"

type HeroSectionProps = {
  backgroundImage: string
  title: string
  description: string
  className?: string
  buttonText?: string
  onButtonClick?: () => void
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  backgroundImage,
  title,
  description,
  buttonText = "Get Started",
  className = "",
  onButtonClick,
}) => {
  return (
    <section
      className={cn("relative min-h-[500px] flex items-center justify-center bg-cover bg-center", className)}
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>
      {/* Content */}
      <div className="relative z-10 text-center text-slate-100 px-4">
        <div className="max-w-md mx-auto">
          <h1 className="text-5xl font-bold mb-5">{title}</h1>
          <p className="mb-5 text-xl">{description}</p>
          {onButtonClick && (
            <Button size="lg" variant="default" onClick={onButtonClick} className="rounded-xl bg-slate-200 text-[#1b2a41]">
              {buttonText}
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}
