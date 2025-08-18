"use client"

import type { Song } from "@/lib/types"
import Image from "next/image"
import { useEffect, useState } from "react"

interface SongInfoProps {
  song: Song
  isPlaying: boolean
}

export function SongInfo({ song, isPlaying }: SongInfoProps) {
  const [animationClass, setAnimationClass] = useState("")

  useEffect(() => {
    if (isPlaying) {
      setAnimationClass("animate-pulse")
    } else {
      setAnimationClass("")
    }
  }, [isPlaying])

  return (
    <div className="flex flex-col items-center mb-8">
      <div className={`relative w-48 h-48 mb-6 rounded-lg overflow-hidden shadow-lg ${animationClass}`}>
        <Image src={song.coverUrl || "/placeholder.svg"} alt={`${song.title} cover`} fill className="object-cover" />
      </div>

      <div className="text-center">
        <h2 className="text-2xl font-bold text-white mb-1">{song.title}</h2>
        <p className="text-gray-400 mb-1">{song.artist}</p>
        <p className="text-gray-500 text-sm">{song.album}</p>
      </div>
    </div>
  )
}
