import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, PartyPopper, Cake, Gift, Sparkles } from "lucide-react"

const wishes = [
  {
    icon: Cake,
    title: "May all your dreams come true",
    message:
      "This year, I hope every single dream you've ever had becomes a reality. You deserve all the happiness in the world!",
    color: "from-[#FF69B4] to-[#FFB4E5]",
  },
  {
    icon: Sparkles,
    title: "Endless joy and laughter",
    message: "May your days be filled with endless laughter, joy, and all the things that make your heart smile!",
    color: "from-[#FFA500] to-[#FFE4A0]",
  },
  {
    icon: Gift,
    title: "Amazing adventures ahead",
    message: "Here's to new adventures, incredible experiences, and memories that will last a lifetime!",
    color: "from-[#3B82F6] to-[#A8D5FF]",
  },
  {
    icon: PartyPopper,
    title: "Love and success in everything",
    message: "May you find success in all your endeavors and be surrounded by people who love and appreciate you!",
    color: "from-[#A855F7] to-[#C4B5FD]",
  },
]

export default function WishesPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#FFF9F0] via-[#F0F4FF] to-[#FFE8F5] relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-[#FFE4A0]/30 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-20 right-10 w-40 h-40 bg-[#FFB4E5]/30 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute top-1/2 left-1/2 w-24 h-24 bg-[#A8D5FF]/30 rounded-full blur-2xl animate-float"
          style={{ animationDelay: "2s" }}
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
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border-2 border-[#FFA500]">
            <PartyPopper className="w-4 h-4 text-[#FFA500]" />
            <span className="text-sm font-semibold text-[#2D2D2D]">{"Special Birthday Wishes"}</span>
            <PartyPopper className="w-4 h-4 text-[#FFA500]" />
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-[#2D2D2D] mb-4">{"My Wishes For You 🎂"}</h1>

          <p className="text-xl text-[#4A4A4A] max-w-2xl mx-auto leading-relaxed">
            {"All the love, hope, and happiness I wish for you on your special day!"}
          </p>
        </div>

        {/* Hero GIF */}
        <div className="max-w-3xl mx-auto mb-16">
          <div className="bg-white/90 backdrop-blur-md rounded-3xl p-8 shadow-2xl border-4 border-[#FFA500]">
            <img src="/images/4.gif" alt="Cute cat" className="w-full h-96 object-contain rounded-2xl mb-4" />
            <p className="text-center text-2xl font-bold text-[#2D2D2D]">Make a wish and blow out the candles!</p>
          </div>
        </div>

        {/* Wishes Grid */}
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 mb-16">
          {wishes.map((wish, index) => {
            const Icon = wish.icon
            return (
              <div
                key={index}
                className="bg-white/90 backdrop-blur-md rounded-3xl p-8 shadow-xl border-2 border-[#FFE4A0] hover:border-[#FFA500] transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
              >
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${wish.color} rounded-2xl flex items-center justify-center mb-4`}
                >
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-[#2D2D2D] mb-3">{wish.title}</h2>
                <p className="text-lg text-[#6B6B6B] leading-relaxed">{wish.message}</p>
              </div>
            )
          })}
        </div>

        {/* Personal Message */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-gradient-to-br from-[#FF69B4] to-[#A855F7] rounded-3xl p-1 shadow-2xl">
            <div className="bg-white rounded-3xl p-8 md:p-12">
              <div className="text-center">
                <div className="mb-6">
                  <img
                    src="/images/7.gif"
                    alt="Bear with hearts"
                    className="w-64 h-64 object-contain mx-auto rounded-2xl"
                  />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-[#2D2D2D] mb-6">
                  {"From Sunny, Your Bestie Forever"}
                </h2>
                <p className="text-xl text-[#4A4A4A] leading-relaxed mb-6">
                  {
                    "Tanya, you are one in a million! Thank you for being the most incredible friend anyone could ask for. You make life brighter, funnier, and so much more meaningful. Here's to another amazing year of adventures, laughter, and unforgettable memories together!"
                  }
                </p>
                <p className="text-2xl font-bold text-transparent bg-gradient-to-r from-[#FF69B4] via-[#A855F7] to-[#3B82F6] bg-clip-text mb-4">
                  {"Happy Birthday, bestie! I love you to the moon and back!"}
                </p>
                {/* Beautiful ending message */}
                <p className="text-4xl font-black bg-gradient-to-r from-pink-500 via-purple-500 to-rose-500 bg-clip-text text-transparent">
                  You will be my cutu forever
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Confetti GIFs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-16">
          <img src="/images/6.gif" alt="Cute character" className="w-full h-32 object-contain rounded-2xl" />
          <img src="/images/3.gif" alt="Cute chick" className="w-full h-32 object-contain rounded-2xl" />
          <img src="/images/5.gif" alt="Cute panda" className="w-full h-32 object-contain rounded-2xl" />
          <img src="/images/9.gif" alt="Cute bunny" className="w-full h-32 object-contain rounded-2xl" />
        </div>
      </div>
    </main>
  )
}
