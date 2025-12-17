import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Heart, Star } from "lucide-react"

const reasons = [
  {
    title: "You're the most loyal friend",
    description:
      "No matter what happens, you're always there. Rain or shine, good times or bad times, you never give up on the people you love!",
    gif: "/images/2.jpg",
  },
  {
    title: "Your laugh is contagious",
    description:
      "When you laugh, everyone around you can't help but smile. Your joy lights up every room you walk into!",
    gif: "/images/10.gif",
  },
  {
    title: "You're incredibly thoughtful",
    description:
      "You remember the little things that matter. You always know how to make people feel special and loved!",
    gif: "/images/8.gif",
  },
  {
    title: "You're brave and strong",
    description: "You face challenges head-on and never back down. Your strength inspires everyone around you!",
    gif: "/images/4.gif",
  },
  {
    title: "You bring out the best in others",
    description:
      "You have this amazing ability to make everyone feel like the best version of themselves. You're a true gem!",
    gif: "/images/6.gif",
  },
  {
    title: "You're absolutely hilarious",
    description:
      "Your sense of humor is unmatched! You can turn any boring moment into an adventure with your wit and comedy!",
    gif: "/images/3.gif",
  },
]

export default function ReasonsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#FFE8F5] via-[#FFF9F0] to-[#F0F4FF] relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 w-32 h-32 bg-[#FFB4E5]/20 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-10 left-10 w-40 h-40 bg-[#A8D5FF]/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1.5s" }}
        />
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        <Link href="/">
          <Button variant="ghost" className="mb-8 text-[#2D2D2D] hover:bg-white/50">
            <ArrowLeft className="w-4 h-4 mr-2" />
            {"Back to Home"}
          </Button>
        </Link>

        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border-2 border-[#FF69B4]">
            <Heart className="w-4 h-4 text-[#FF69B4]" />
            <span className="text-sm font-semibold text-[#2D2D2D]">{"Reasons Why Tanya is Amazing"}</span>
            <Heart className="w-4 h-4 text-[#FF69B4]" />
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-[#2D2D2D] mb-4">{"Why You're The Best! ✨"}</h1>

          <p className="text-xl text-[#4A4A4A] max-w-2xl mx-auto leading-relaxed">
            {"Here are just a few of the countless reasons why you're absolutely incredible!"}
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="bg-white/90 backdrop-blur-md rounded-3xl p-8 shadow-xl border-2 border-[#FFB4E5] hover:border-[#FF69B4] transition-all duration-300 hover:shadow-2xl"
            >
              <div className="flex flex-col md:flex-row gap-6 items-center">
                <div className="w-full md:w-1/3">
                  <img
                    src={reason.gif || "/placeholder.svg"}
                    alt={reason.title}
                    className="w-full h-48 object-cover rounded-2xl"
                  />
                </div>
                <div className="w-full md:w-2/3">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#FF69B4] to-[#FFB4E5] rounded-full flex items-center justify-center flex-shrink-0">
                      <Star className="w-5 h-5 text-white fill-white" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-[#2D2D2D] leading-tight">{reason.title}</h2>
                  </div>
                  <p className="text-lg text-[#6B6B6B] leading-relaxed">{reason.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="bg-white/90 backdrop-blur-md rounded-3xl p-8 shadow-xl max-w-2xl mx-auto border-2 border-[#FFB4E5]">
            <img src="/images/9.gif" alt="Cute bunny" className="w-48 h-48 object-contain mx-auto mb-4" />
            <p className="text-2xl font-bold text-[#2D2D2D] mb-3">{"And that's just the beginning!"}</p>
            <p className="text-lg text-[#6B6B6B] mb-4">
              {
                "There are a million more reasons why you're amazing. You make the world a better place just by being in it!"
              }
            </p>
            <p className="text-3xl font-black bg-gradient-to-r from-pink-500 via-purple-500 to-rose-500 bg-clip-text text-transparent">
              You will be my cutu forever
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
