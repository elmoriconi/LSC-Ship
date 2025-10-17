import { useEffect, useRef, useState } from "react";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Star, Ship, Heart } from "lucide-react";

export default function CruiseReviews() {
  const listRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Effetto di auto-scroll 
  useEffect(() => {
    const container = listRef.current;
    if (!container) return;

    const scrollSpeed = 0.7; // velocità scroll
    const interval = setInterval(() => {
      if (!isPaused) {
        if (container.scrollHeight - container.scrollTop <= container.clientHeight + 1) {
          container.scrollTop = 0; // torna all’inizio
        } else {
          container.scrollTop += scrollSpeed;
        }
      }
    }, 20);

    return () => clearInterval(interval);
  }, [isPaused]);

  const reviews = [
    {
      id: 1,
      name: "Luca Marino",
      title: "Mediterranean Dream",
      avatar: "https://img.daisyui.com/images/profile/demo/1@94.webp",
      text: "Il viaggio nel Mediterraneo è stato semplicemente magico. Ogni porto era un gioiello e il servizio a bordo impeccabile.",
    },
    {
      id: 2,
      name: "Sara Bellini",
      title: "Nordic Explorer",
      avatar: "https://img.daisyui.com/images/profile/demo/2@94.webp",
      text: "Ho amato i fiordi norvegesi! Le viste mozzafiato e la nave super confortevole. Un’esperienza che rifarei subito!",
    },
    {
      id: 3,
      name: "Gianni Russo",
      title: "Caribbean Vibes",
      avatar: "https://img.daisyui.com/images/profile/demo/3@94.webp",
      text: "Il sole dei Caraibi, il mare turchese e i cocktail a bordo... non potevo chiedere di meglio!",
    },
    {
      id: 4,
      name: "Elena Moretti",
      title: "Baltic Treasures",
      avatar: "https://img.daisyui.com/images/profile/demo/4@94.webp",
      text: "Una crociera tra città d’arte e cultura nordica. L’organizzazione è stata perfetta in ogni dettaglio.",
    },
    {
      id: 5,
      name: "Francesco Bianchi",
      title: "Greek Odyssey",
      avatar: "https://img.daisyui.com/images/profile/demo/5@94.webp",
      text: "Santorini al tramonto dalla nave è stata un’emozione unica. Ottimo cibo e cabina con vista spettacolare!",
    },
    {
      id: 6,
      name: "Martina De Luca",
      title: "Adriatic Escape",
      avatar: "https://img.daisyui.com/images/profile/demo/6@94.webp",
      text: "Bellissima esperienza tra le coste croate. Equipaggio gentile e tante attività a bordo!",
    },
    {
      id: 7,
      name: "Riccardo Leone",
      title: "Atlantic Adventure",
      avatar: "https://img.daisyui.com/images/profile/demo/7@94.webp",
      text: "Un viaggio epico attraverso l’Atlantico! Ho conosciuto persone fantastiche e visto panorami indimenticabili.",
    },
    {
      id: 8,
      name: "Valeria Costa",
      title: "Coral Paradise",
      avatar: "https://img.daisyui.com/images/profile/demo/8@94.webp",
      text: "Le immersioni e le spiagge coralline sono state spettacolari. Nave moderna e staff eccezionale!",
    },
    {
      id: 9,
      name: "Matteo Gallo",
      title: "Arctic Lights",
      avatar: "https://img.daisyui.com/images/profile/demo/9@94.webp",
      text: "Vedere l’aurora boreale dal ponte è stato un sogno. Crociera tranquilla e affascinante.",
    },
    {
      id: 10,
      name: "Chiara Fontana",
      title: "Pacific Escape",
      avatar: "https://img.daisyui.com/images/profile/demo/10@94.webp",
      text: "Un’avventura nel Pacifico tra isole remote e paesaggi mozzafiato. Tornerò sicuramente!",
    },
  ];

  return (
    <Card className="shadow-lg bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl w-full h-[450px] mt-4 hover:scale-105 overflow-hidden">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Ship className="text-blue-500 w-6 h-6" />
          <h2 className="text-xl font-bold text-slate-800">Recent Cruise Reviews</h2>
        </div>
        <p className="text-xs text-muted-foreground">Esperienze vere dei nostri viaggiatori</p>
      </CardHeader>

      <CardContent>
        <div
          ref={listRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="flex flex-col gap-4 max-h-[380px] overflow-y-auto no-scrollbar pr-2"
        >
          {reviews.map((review) => (
            <div
              key={review.id}
              className="flex items-start gap-4 bg-white rounded-xl p-4 shadow-sm border hover:shadow-md transition-all duration-200"
            >
              <img
                src={review.avatar}
                alt={review.name}
                className="w-12 h-12 rounded-full border"
              />
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm">{review.name}</span>
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-400" />
                </div>
                <span className="text-xs text-slate-500 font-semibold uppercase">
                  {review.title}
                </span>
                <p className="text-sm text-slate-700 mt-1">{review.text}</p>
              </div>
              <button className="ml-auto opacity-70 hover:opacity-100 transition">
                <Heart className="w-5 h-5 text-rose-500" />
              </button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
