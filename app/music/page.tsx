"use client"

import { useState, useRef } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Music, Play, Pause, SkipForward, SkipBack } from "lucide-react"

const playlist = [
  {
    title: "Tum Hi Ho",
    artist: "Arijit Singh",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    gif: "/images/7.gif",
  },
  {
    title: "Kal Ho Naa Ho",
    artist: "Sonu Nigam",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    gif: "/images/8.gif",
  },
  {
    title: "Levitating",
    artist: "Dua Lipa",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    gif: "/images/4.gif",
  },
  {
    title: "Channa Mereya",
    artist: "Arijit Singh",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    gif: "/images/5.gif",
  },
  {
    title: "Anti-Hero",
    artist: "Taylor Swift",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    gif: "/images/6.gif",
  },
  {
    title: "Dil Diyan Gallan",
    artist: "Atif Aslam",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    gif: "/images/9.gif",
  },
  {
    title: "Flowers",
    artist: "Miley Cyrus",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
    gif: "/images/3.gif",
  },
  {
    title: "Kesariya",
    artist: "Arijit Singh",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    gif: "/images/10.gif",
  },
]

export default function MusicPage() {
  const [currentSong, setCurrentSong] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const nextSong = () => {
    setCurrentSong((prev) => (prev + 1) % playlist.length)
    setIsPlaying(false)
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
  }

  const previousSong = () => {
    setCurrentSong((prev) => (prev - 1 + playlist.length) % playlist.length)
    setIsPlaying(false)
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-violet-100 via-purple-100 to-pink-100 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-violet-300/30 to-purple-300/30 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-br from-pink-300/30 to-rose-300/30 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        <Link href="/">
          <Button variant="ghost" className="mb-8 text-gray-800 hover:bg-white/50 font-bold">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </Link>

        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full mb-6 border-2 border-violet-300">
            <Music className="w-5 h-5 text-violet-500" />
            <span className="text-sm font-bold text-gray-800">Tanya's Birthday Playlist</span>
            <Music className="w-5 h-5 text-violet-500" />
          </div>

          <h1 className="text-5xl md:text-7xl font-black text-gray-800 mb-4">Your Special Songs</h1>

          <p className="text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed font-semibold">
            Songs that remind me of you and our amazing friendship!
          </p>
        </div>

        <audio
          ref={audioRef}
          src={playlist[currentSong].url}
          onEnded={nextSong}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />

        {/* Music Player */}
        <div className="max-w-3xl mx-auto mb-16">
          <div className="bg-gradient-to-br from-white/95 to-violet-50/95 backdrop-blur-md rounded-3xl p-8 shadow-2xl border-4 border-violet-300">
            {/* Cute GIF */}
            <div className="mb-8">
              <img
                src={playlist[currentSong].gif || "/placeholder.svg"}
                alt="Cute character"
                className="w-full h-96 object-contain rounded-2xl"
              />
            </div>

            {/* Song Info */}
            <div className="text-center mb-8">
              <h2 className="text-3xl font-black text-gray-800 mb-2">{playlist[currentSong].title}</h2>
              <p className="text-xl text-gray-600 font-semibold">{playlist[currentSong].artist}</p>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-4">
              <Button
                onClick={previousSong}
                variant="outline"
                size="icon"
                className="w-14 h-14 rounded-full border-4 border-violet-400 hover:bg-violet-100 bg-white font-bold"
              >
                <SkipBack className="w-6 h-6 text-violet-600" />
              </Button>

              <Button
                onClick={togglePlay}
                className="w-20 h-20 rounded-full bg-gradient-to-br from-violet-500 to-purple-500 hover:scale-105 transition-transform shadow-lg"
              >
                {isPlaying ? <Pause className="w-8 h-8 text-white" /> : <Play className="w-8 h-8 text-white" />}
              </Button>

              <Button
                onClick={nextSong}
                variant="outline"
                size="icon"
                className="w-14 h-14 rounded-full border-4 border-violet-400 hover:bg-violet-100 bg-white"
              >
                <SkipForward className="w-6 h-6 text-violet-600" />
              </Button>
            </div>

            {/* Progress Info */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600 font-semibold">
                Song {currentSong + 1} of {playlist.length}
              </p>
            </div>
          </div>
        </div>

        {/* Playlist */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-black text-center text-gray-800 mb-8">Full Playlist</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {playlist.map((song, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentSong(index)
                  setIsPlaying(false)
                  if (audioRef.current) {
                    audioRef.current.pause()
                    audioRef.current.currentTime = 0
                  }
                }}
                className={`bg-gradient-to-br from-white/90 to-violet-50/90 backdrop-blur-md rounded-2xl p-6 shadow-lg border-4 transition-all hover:shadow-xl hover:-translate-y-1 text-left ${
                  currentSong === index ? "border-violet-500 scale-105" : "border-violet-200"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg ${
                      currentSong === index ? "bg-gradient-to-br from-violet-500 to-purple-500" : "bg-gray-200"
                    }`}
                  >
                    <Music className={`w-6 h-6 ${currentSong === index ? "text-white" : "text-gray-600"}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-black text-gray-800 mb-1">{song.title}</h3>
                    <p className="text-gray-600 font-semibold">{song.artist}</p>
                  </div>
                  {currentSong === index && isPlaying && (
                    <div className="flex gap-1">
                      <div className="w-1 h-6 bg-violet-500 rounded animate-pulse" />
                      <div className="w-1 h-6 bg-violet-500 rounded animate-pulse" style={{ animationDelay: "0.2s" }} />
                      <div className="w-1 h-6 bg-violet-500 rounded animate-pulse" style={{ animationDelay: "0.4s" }} />
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
