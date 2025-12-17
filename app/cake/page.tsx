"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Cake, Sparkles } from "lucide-react"

export default function CakePage() {
  const [candlesLit, setCandlesLit] = useState(true)
  const [wishMade, setWishMade] = useState(false)

  const blowCandles = () => {
    setCandlesLit(false)
    setTimeout(() => setWishMade(true), 500)
  }

  const relightCandles = () => {
    setCandlesLit(true)
    setWishMade(false)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#FFF9F0] via-[#FFE8F5] to-[#F0F4FF] relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-[#FFB4E5]/20 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-20 right-10 w-40 h-40 bg-[#A8D5FF]/20 rounded-full blur-3xl animate-float"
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
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border-2 border-[#FF1493]">
            <Cake className="w-4 h-4 text-[#FF1493]" />
            <span className="text-sm font-semibold text-[#2D2D2D]">Birthday Cake Time!</span>
            <Cake className="w-4 h-4 text-[#FF1493]" />
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-[#2D2D2D] mb-4">Make a Wish, Tanya!</h1>

          <p className="text-xl text-[#4A4A4A] max-w-2xl mx-auto leading-relaxed">
            Time to blow out the candles and make your birthday wish come true!
          </p>
        </div>

        {/* Interactive Cake Section */}
        <div className="max-w-3xl mx-auto mb-16">
          <div className="bg-white/90 backdrop-blur-md rounded-3xl p-8 shadow-2xl border-4 border-[#FFB4E5]">
            {candlesLit ? (
              <img
                src="https://media.giphy.com/media/g5R9dok94mrIvplmZd/giphy.gif"
                alt="Birthday cake with lit candles"
                className="w-full h-96 object-cover rounded-2xl mb-6"
              />
            ) : (
              <img
                src="https://media.giphy.com/media/feio2yIUMtdqWjRiaF/giphy.gif"
                alt="Birthday celebration"
                className="w-full h-96 object-cover rounded-2xl mb-6"
              />
            )}

            {!wishMade ? (
              <div className="text-center">
                <p className="text-2xl font-bold text-[#2D2D2D] mb-6">
                  Close your eyes, make a wish, and blow out the candles!
                </p>
                <Button
                  onClick={blowCandles}
                  className="bg-gradient-to-r from-[#FF69B4] to-[#FF1493] text-white px-8 py-6 text-lg font-semibold rounded-full hover:scale-105 transition-transform"
                  disabled={!candlesLit}
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Blow Out Candles
                </Button>
              </div>
            ) : (
              <div className="text-center space-y-4">
                <p className="text-3xl font-bold text-transparent bg-gradient-to-r from-[#FF69B4] to-[#A855F7] bg-clip-text mb-4">
                  Your wish has been sent to the universe!
                </p>
                <p className="text-xl text-[#4A4A4A] mb-6">May all your dreams come true this year, Tanya!</p>
                <Button
                  onClick={relightCandles}
                  variant="outline"
                  className="border-2 border-[#FF69B4] text-[#FF69B4] hover:bg-[#FFE8F5] bg-transparent"
                >
                  Light Candles Again
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Cute Animal GIFs Gallery */}
        <div className="max-w-5xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-center text-[#2D2D2D] mb-8">Sweet Birthday Celebration!</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-xl border-2 border-[#FFB4E5]">
              <img src="/images/5.gif" alt="Cute panda" className="w-full h-64 object-contain rounded-xl" />
            </div>
            <div className="bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-xl border-2 border-[#FFB4E5]">
              <img src="/images/6.gif" alt="Cuteness overload" className="w-full h-64 object-contain rounded-xl" />
            </div>
            <div className="bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-xl border-2 border-[#FFB4E5]">
              <img src="/images/3.gif" alt="Cute chick" className="w-full h-64 object-contain rounded-xl" />
            </div>
          </div>
        </div>

        {/* Birthday Message */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-[#FF69B4] to-[#A855F7] rounded-3xl p-1 shadow-2xl">
            <div className="bg-white rounded-3xl p-8 text-center">
              <img src="/images/7.gif" alt="Bear with hearts" className="w-48 h-48 object-contain mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-[#2D2D2D] mb-4">Every year with you is sweeter than the last!</h3>
              <p className="text-lg text-[#6B6B6B] leading-relaxed mb-4">
                Just like this delicious cake, you make life so much sweeter. Here's to another year of amazing
                memories, endless laughter, and all the cake we can eat!
              </p>
              <p className="text-3xl font-black bg-gradient-to-r from-pink-500 via-purple-500 to-rose-500 bg-clip-text text-transparent">
                You will be my cutu forever
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
