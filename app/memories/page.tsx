import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Camera, Heart } from "lucide-react"

const memories = [
  {
    title: "Late night conversations",
    description: "Those deep talks that last until sunrise, solving the world's problems one giggle at a time!",
    gif: "/images/9.gif",
  },
  {
    title: "Dancing like nobody's watching",
    description: "Our impromptu dance parties that turn any boring day into the best day ever!",
    gif: "/images/3.gif",
  },
  {
    title: "Food adventures",
    description: "Trying new restaurants, cooking disasters, and late-night snack runs - all delicious memories!",
    gif: "/images/5.gif",
  },
  {
    title: "Laughing until we cry",
    description: "Those moments when something is SO funny that we can't stop laughing, even when we try!",
    gif: "/images/4.gif",
  },
  {
    title: "Being there for each other",
    description: "Through ups and downs, celebrations and challenges, we've always had each other's backs!",
    gif: "/images/2.jpg",
  },
  {
    title: "Random silly moments",
    description: "All those random, silly moments that make our friendship so special and unique!",
    gif: "/images/6.gif",
  },
]

export default function MemoriesPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#F0F4FF] via-[#FFE8F5] to-[#FFF9F0] relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-32 h-32 bg-[#A8D5FF]/20 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-10 right-20 w-40 h-40 bg-[#FFB4E5]/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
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
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border-2 border-[#3B82F6]">
            <Camera className="w-4 h-4 text-[#3B82F6]" />
            <span className="text-sm font-semibold text-[#2D2D2D]">{"Our Best Memories"}</span>
            <Camera className="w-4 h-4 text-[#3B82F6]" />
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-[#2D2D2D] mb-4">{"Unforgettable Moments 📸"}</h1>

          <p className="text-xl text-[#4A4A4A] max-w-2xl mx-auto leading-relaxed">
            {"A celebration of all the incredible memories we've created together!"}
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {memories.map((memory, index) => (
              <div
                key={index}
                className="bg-white/90 backdrop-blur-md rounded-3xl overflow-hidden shadow-xl border-2 border-[#A8D5FF] hover:border-[#3B82F6] transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
              >
                <div className="relative">
                  <img src={memory.gif || "/placeholder.svg"} alt={memory.title} className="w-full h-64 object-cover" />
                  <div className="absolute top-4 right-4 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center">
                    <Heart className="w-6 h-6 text-[#FF69B4] fill-[#FF69B4]" />
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="text-2xl font-bold text-[#2D2D2D] mb-3">{memory.title}</h2>
                  <p className="text-lg text-[#6B6B6B] leading-relaxed">{memory.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-16">
          <div className="bg-white/90 backdrop-blur-md rounded-3xl p-8 shadow-xl max-w-2xl mx-auto border-2 border-[#A8D5FF]">
            <img src="/images/7.gif" alt="Cute bear" className="w-48 h-48 object-contain mx-auto mb-4" />
            <p className="text-2xl font-bold text-[#2D2D2D] mb-3">{"Here's to many more memories!"}</p>
            <p className="text-lg text-[#6B6B6B] mb-4">
              {"Every moment with you is special, and I can't wait to create a million more amazing memories together!"}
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
