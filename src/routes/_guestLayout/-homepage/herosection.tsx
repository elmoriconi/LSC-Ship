import React, { useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Link } from "@tanstack/react-router"
import { cn } from "@/lib/utils"


type HeroSectionProps = {
  backgroundImage: string
  title: string
  description: string
  className?: string
  buttonText?: string
  onButtonClick?: () => void
  items?: any[]  // lista facoltativa di oggetti con ID
  path?: string                     // path base, es: "destinations"
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  backgroundImage,
  title,
  description,
  buttonText = "Get Started",
  className = "",
  onButtonClick,
  items,
  path,
}) => {
  // Se è presente una lista, scegli un elemento random
  const randomItem = useMemo(() => {
    if (!items || items.length === 0) return null
    const index = Math.floor(Math.random() * items.length)
    return items[index]
  }, [items])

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
          <p className="mb-5">{description}</p>

          {/* Caso 1: link dinamico se lista e path sono presenti */}
          {randomItem && path ? (
            // @ts-ignore
            <Link to={`/${path}/${randomItem.id}`}
              className="inline-block"
            >
              <Button size="lg" variant="default">
                {buttonText}
              </Button>
            </Link>
          ) : (
            /* Caso 2: pulsante classico se onButtonClick è definito */
            onButtonClick && (
              <Button size="lg" variant="default" onClick={onButtonClick}>
                {buttonText}
              </Button>
            )
          )}
        </div>
      </div>
    </section>
  )
}
