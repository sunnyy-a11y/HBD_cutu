import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Heart, Sparkles, Coffee, Pizza } from "lucide-react"

const funFacts = [
  {
    icon: Heart,
    fact: "Best Friends Since...",
    description: "The moment we met, we knew we'd be besties forever! Time flies when you're having fun!",
    gif: "/images/2.jpg",
  },
  {
    icon: Coffee,
    fact: "Coffee Dates: Infinite",
    description: "We've had SO many coffee dates that we've lost count. Each one is better than the last!",
    gif: "/images/8.gif",
  },
  {
    icon: Sparkles,
    fact: "Inside Jokes: Too Many",
    description: "We have so many inside jokes that sometimes we just burst out laughing and nobody else gets it!",
    gif: "/images/10.gif",
  },
  {
    icon: Pizza,
    fact: "Late Night Snacks: Countless",
    description: "Our midnight snack runs are legendary. Nothing beats good food and even better company!",
    gif: "/images/5.gif",
  },
]

export default function FunPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#FFE8F5] via-[#FFF9F0] to-[#F0F4FF] relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-[#FDE68A]/20 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-20 right-10 w-40 h-40 bg-[#FFB4E5]/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        <Link href="/">
          <Button variant="ghost" className="mb-8 text-[#2D2D2D] hover:bg-white/50">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </Link>

        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border-2 border-[#F59E0B]">
            <Sparkles className="w-4 h-4 text-[#F59E0B]" />
            <span className="text-sm font-semibold text-[#2D2D2D]">Fun Facts About Us</span>
            <Sparkles className="w-4 h-4 text-[#F59E0B]" />
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-[#2D2D2D] mb-4">Our Friendship in Numbers</h1>

          <p className="text-xl text-[#4A4A4A] max-w-2xl mx-auto leading-relaxed">
            Some cute and funny facts about our amazing friendship!
          </p>
        </div>

        {/* Hero GIF */}
        <div className="max-w-3xl mx-auto mb-16">
          <div className="bg-white/90 backdrop-blur-md rounded-3xl p-8 shadow-2xl border-4 border-[#FDE68A]">
            <img src="/images/9.gif" alt="Cute bunny" className="w-full h-80 object-contain rounded-2xl mb-4" />
            <p className="text-center text-2xl font-bold text-[#2D2D2D]">You + Me = Best Friends Forever!</p>
          </div>
        </div>

        {/* Fun Facts Grid */}
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 mb-16">
          {funFacts.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={index}
                className="bg-white/90 backdrop-blur-md rounded-3xl overflow-hidden shadow-xl border-2 border-[#FDE68A] hover:border-[#F59E0B] transition-all hover:shadow-2xl hover:-translate-y-1"
              >
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#F59E0B] to-[#FDE68A] rounded-xl flex items-center justify-center">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#2D2D2D]">{item.fact}</h3>
                  </div>
                  <p className="text-lg text-[#6B6B6B] mb-4">{item.description}</p>
                </div>
                <img src={item.gif || "/placeholder.svg"} alt={item.fact} className="w-full h-48 object-cover" />
              </div>
            )
          })}
        </div>

        {/* Stats Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-gradient-to-br from-[#F59E0B] to-[#FDE68A] rounded-3xl p-1 shadow-2xl">
            <div className="bg-white rounded-3xl p-8">
              <h2 className="text-3xl font-bold text-center text-[#2D2D2D] mb-8">Our Friendship Stats</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#F59E0B] mb-2">∞</div>
                  <p className="text-[#6B6B6B]">Laughs Shared</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#F59E0B] mb-2">∞</div>
                  <p className="text-[#6B6B6B]">Memories Made</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#F59E0B] mb-2">100%</div>
                  <p className="text-[#6B6B6B]">Loyalty Level</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#F59E0B] mb-2">Forever</div>
                  <p className="text-[#6B6B6B]">Duration</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Final Message */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-white/90 backdrop-blur-md rounded-3xl p-8 shadow-xl text-center border-2 border-[#FDE68A]">
            <img src="/images/4.gif" alt="Cute cat" className="w-48 h-48 object-contain mx-auto mb-4" />
            <p className="text-2xl font-bold text-[#2D2D2D] mb-4">
              Every single moment with you is a fun fact worth remembering!
            </p>
            <p className="text-lg text-[#6B6B6B] mb-4">
              Here's to creating even more amazing memories and fun facts together. Happy Birthday, bestie!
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
