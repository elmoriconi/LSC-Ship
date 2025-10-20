import { Button } from "@/components/ui/button"
import React from "react"

// export const HeroSection: React.FC = () => {
//   return (
//     <section
//       className="relative h-screen flex items-center justify-center bg-cover bg-center"
//       style={{
//         backgroundImage:
//           "url(https://img.daisyui.com/images/stock/photo-1507358522600-9f71e620c44e.webp)",
//       }}
//     >
//       {/* Overlay */}
//       <div className="absolute inset-0 bg-black/50"></div>

//       {/* Content */}
//       <div className="relative z-10 text-center text-white px-4">
//         <div className="max-w-md mx-auto">
//           <h1 className="text-5xl font-bold mb-5">Hello there</h1>
//           <p className="mb-5">
//             Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
//             quasi. In deleniti eaque aut repudiandae et a id nisi.
//           </p>
//           <Button size="lg" variant="default">
//             Get Started
//           </Button>
//         </div>
//       </div>
//     </section>
//   )
// }

type HeroSectionProps = {
  backgroundImage: string
  title: string
  description: string
  buttonText?: string
  onButtonClick?: () => void
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  backgroundImage,
  title,
  description,
  buttonText = "Get Started",
  onButtonClick,
}) => {
  return (
    <section
      className="relative min-h-[500px] flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4">
        <div className="max-w-md mx-auto">
          <h1 className="text-5xl font-bold mb-5">{title}</h1>
          <p className="mb-5">{description}</p>
          {onButtonClick && (
            <Button size="lg" variant="default" onClick={onButtonClick}>
              {buttonText}
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}
