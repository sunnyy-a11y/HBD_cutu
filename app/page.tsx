"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Sparkles, Gift, PartyPopper, ArrowRight, Cake, Music, Heart, MessageCircle, Star } from "lucide-react"

export default function HomePage() {
  const [showContent, setShowContent] = useState(false)
  const [introPhase, setIntroPhase] = useState<"enter" | "exit" | "done">("enter")
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([])

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const exitTimer = window.setTimeout(() => setIntroPhase("exit"), 1800)
    const doneTimer = window.setTimeout(() => {
      setIntroPhase("done")
      setShowContent(true)
      document.body.style.overflow = prevOverflow
    }, 2700)

    return () => {
      window.clearTimeout(exitTimer)
      window.clearTimeout(doneTimer)
      document.body.style.overflow = prevOverflow
    }
  }, [])

  const skipIntro = () => {
    if (introPhase === "done") return
    setIntroPhase("exit")
    window.setTimeout(() => {
      setIntroPhase("done")
      setShowContent(true)
      document.body.style.overflow = ""
    }, 900)
  }

  const createParticles = (e: React.MouseEvent) => {
    const rect = (e.target as HTMLElement).getBoundingClientRect()
    const x = rect.left + rect.width / 2
    const y = rect.top + rect.height / 2

    const newParticles = Array.from({ length: 15 }, (_, i) => ({
      id: Date.now() + i,
      x: x + (Math.random() - 0.5) * 100,
      y: y + (Math.random() - 0.5) * 100,
    }))

    setParticles((prev) => [...prev, ...newParticles])
    setTimeout(() => setParticles((prev) => prev.filter((p) => !newParticles.find((n) => n.id === p.id))), 1000)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 relative overflow-hidden">
      {introPhase !== "done" && (
        <div
          className={`fixed inset-0 z-[100] bg-black flex items-center justify-center ${introPhase === "exit" ? "intro-exit" : "intro-enter"}`}
          onClick={skipIntro}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") skipIntro()
          }}
          role="dialog"
          aria-label="Birthday intro"
          tabIndex={0}
        >
          <div className="text-center px-6">
            <p className="text-white/60 text-sm font-semibold tracking-wide mb-4">Tap to skip</p>
            <h1 className="text-white text-5xl md:text-7xl font-black tracking-tight">Happiest Birthday</h1>
            <div className="mt-6 text-white/70 font-semibold">✨</div>
          </div>
        </div>
      )}

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-pink-300/30 to-rose-300/30 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-br from-purple-300/30 to-indigo-300/30 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute top-1/2 left-1/3 w-24 h-24 bg-gradient-to-br from-blue-300/30 to-cyan-300/30 rounded-full blur-2xl animate-float"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute top-1/4 right-1/4 w-36 h-36 bg-gradient-to-br from-amber-300/20 to-yellow-300/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1.5s" }}
        />
      </div>

      <div className="fixed inset-0 pointer-events-none z-50">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute w-2 h-2 animate-ping"
            style={{
              left: particle.x,
              top: particle.y,
            }}
          >
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
          </div>
        ))}
      </div>

      <div
        className={`container mx-auto px-4 py-16 relative z-10 transition-all duration-1000 ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full mb-6 border-2 border-pink-300 shadow-lg">
            <Sparkles className="w-5 h-5 text-pink-500" />
            <span className="text-sm font-bold text-gray-800">Made Specially for Tanya by Sunny</span>
            <Sparkles className="w-5 h-5 text-pink-500" />
          </div>

          <h1 className="text-6xl md:text-8xl font-black mb-4 text-gray-800 relative">
            <span className="inline-block animate-bounce-slow">H</span>
            <span className="inline-block animate-bounce-slow" style={{ animationDelay: "0.1s" }}>
              A
            </span>
            <span className="inline-block animate-bounce-slow" style={{ animationDelay: "0.2s" }}>
              P
            </span>
            <span className="inline-block animate-bounce-slow" style={{ animationDelay: "0.3s" }}>
              P
            </span>
            <span className="inline-block animate-bounce-slow" style={{ animationDelay: "0.4s" }}>
              Y
            </span>
            <span className="inline-block mx-4">🎂</span>
            <span className="inline-block animate-bounce-slow" style={{ animationDelay: "0.5s" }}>
              B
            </span>
            <span className="inline-block animate-bounce-slow" style={{ animationDelay: "0.6s" }}>
              D
            </span>
            <span className="inline-block animate-bounce-slow" style={{ animationDelay: "0.7s" }}>
              A
            </span>
            <span className="inline-block animate-bounce-slow" style={{ animationDelay: "0.8s" }}>
              Y
            </span>
          </h1>

          <h2 className="text-5xl md:text-7xl font-black bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent mb-6 animate-pulse">
            TANYA!
          </h2>

          <p className="text-xl md:text-2xl text-gray-700 max-w-2xl mx-auto leading-relaxed font-semibold">
            Your bestie Sunny made this super special website just for you!
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-gradient-to-br from-white/95 to-pink-50/95 backdrop-blur-md rounded-3xl p-8 shadow-2xl border-4 border-pink-300">
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <img src="/images/10.gif" alt="Cute kittens" className="w-full h-48 object-cover rounded-2xl shadow-lg" />
              <img
                src="/images/8.gif"
                alt="Cute cat being petted"
                className="w-full h-48 object-cover rounded-2xl shadow-lg"
              />
              <img
                src="/images/4.gif"
                alt="Cute cat with sparkles"
                className="w-full h-48 object-cover rounded-2xl shadow-lg"
              />
            </div>
            <p className="text-center text-xl text-gray-700 font-bold">
              These cuties are here to celebrate your special day!
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <Link href="/reasons" onClick={createParticles}>
            <div className="bg-gradient-to-br from-pink-50 to-rose-50 backdrop-blur-md rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-4 border-pink-300 hover:border-pink-500 cursor-pointer">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-rose-400 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-black text-gray-800 mb-2">Why You're Amazing</h3>
              <p className="text-gray-600 mb-4 font-semibold">All the reasons why you're the absolute best!</p>
              <div className="flex items-center gap-2 text-pink-600 font-bold">
                Explore <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </Link>

          <Link href="/memories" onClick={createParticles}>
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 backdrop-blur-md rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-4 border-purple-300 hover:border-purple-500 cursor-pointer">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-indigo-400 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                <Gift className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-black text-gray-800 mb-2">Best Memories</h3>
              <p className="text-gray-600 mb-4 font-semibold">Celebrating our incredible friendship!</p>
              <div className="flex items-center gap-2 text-purple-600 font-bold">
                Explore <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </Link>

          <Link href="/wishes" onClick={createParticles}>
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 backdrop-blur-md rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-4 border-amber-300 hover:border-amber-500 cursor-pointer">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-400 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                <PartyPopper className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-black text-gray-800 mb-2">Birthday Wishes</h3>
              <p className="text-gray-600 mb-4 font-semibold">Special messages just for you!</p>
              <div className="flex items-center gap-2 text-amber-600 font-bold">
                Explore <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </Link>

          <Link href="/cake" onClick={createParticles}>
            <div className="bg-gradient-to-br from-rose-50 to-pink-50 backdrop-blur-md rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-4 border-rose-300 hover:border-rose-500 cursor-pointer">
              <div className="w-16 h-16 bg-gradient-to-br from-rose-400 to-pink-400 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                <Cake className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-black text-gray-800 mb-2">Birthday Cake</h3>
              <p className="text-gray-600 mb-4 font-semibold">Blow out the candles!</p>
              <div className="flex items-center gap-2 text-rose-600 font-bold">
                Explore <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </Link>

          <Link href="/music" onClick={createParticles}>
            <div className="bg-gradient-to-br from-violet-50 to-purple-50 backdrop-blur-md rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-4 border-violet-300 hover:border-violet-500 cursor-pointer">
              <div className="w-16 h-16 bg-gradient-to-br from-violet-400 to-purple-400 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                <Music className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-black text-gray-800 mb-2">Birthday Playlist</h3>
              <p className="text-gray-600 mb-4 font-semibold">Songs that remind me of you!</p>
              <div className="flex items-center gap-2 text-violet-600 font-bold">
                Explore <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </Link>

          <Link href="/fun" onClick={createParticles}>
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 backdrop-blur-md rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-4 border-cyan-300 hover:border-cyan-500 cursor-pointer">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-400 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-black text-gray-800 mb-2">Fun Facts</h3>
              <p className="text-gray-600 mb-4 font-semibold">Cute facts about our friendship!</p>
              <div className="flex items-center gap-2 text-cyan-600 font-bold">
                Explore <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </Link>
        </div>

        <div className="max-w-4xl mx-auto mt-12">
          <Link href="/tanya-gpt" onClick={createParticles}>
            <div className="bg-gradient-to-br from-fuchsia-100 via-pink-100 to-purple-100 backdrop-blur-md rounded-3xl p-10 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:-translate-y-2 border-4 border-fuchsia-400 hover:border-fuchsia-600 cursor-pointer">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 bg-gradient-to-br from-fuchsia-500 to-purple-500 rounded-3xl flex items-center justify-center shadow-lg">
                  <MessageCircle className="w-10 h-10 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-black text-gray-800 mb-2">Chat with Tanya GPT</h3>
                  <p className="text-lg text-gray-700 font-bold">
                    A special AI assistant made just for you by Sunny! Ask anything and get entertained!
                  </p>
                </div>
                <ArrowRight className="w-8 h-8 text-fuchsia-600" />
              </div>
            </div>
          </Link>
        </div>

        {/* Bottom Message */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-br from-pink-100 via-purple-100 to-rose-100 rounded-3xl p-8 shadow-2xl border-4 border-pink-400 max-w-3xl mx-auto">
            <img src="/images/7.gif" alt="Bear with hearts" className="w-48 h-48 object-contain mx-auto mb-6" />
            <p className="text-4xl md:text-5xl font-black bg-gradient-to-r from-pink-500 via-purple-500 to-rose-500 bg-clip-text text-transparent mb-4">
              You will be my cutu forever
            </p>
            <p className="text-xl text-gray-700 font-semibold">Made with love by Sunny, your bestie forever!</p>
          </div>
        </div>
      </div>
    </main>
  )
}
