"use client"

import type { Song } from "@/lib/types"
import { Music } from "lucide-react"

interface PlaylistProps {
  songs: Song[]
  currentSongIndex: number
  onSongSelect: (index: number) => void
}

export function Playlist({ songs, currentSongIndex, onSongSelect }: PlaylistProps) {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4 text-white">Playlist</h2>
      <ul className="space-y-1 max-h-[500px] overflow-y-auto pr-2">
        {songs.map((song, index) => (
          <li
            key={index}
            className={`
              p-2 rounded cursor-pointer flex items-center
              ${currentSongIndex === index ? "bg-emerald-600 text-white" : "hover:bg-gray-700 text-gray-300"}
            `}
            onClick={() => onSongSelect(index)}
          >
            <div className="mr-3">
              <Music size={16} />
            </div>
            <div className="overflow-hidden">
              <p className="font-medium truncate">{song.title}</p>
              <p className="text-xs opacity-70 truncate">{song.artist}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
