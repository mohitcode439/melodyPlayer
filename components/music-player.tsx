"use client"

import { useState, useRef, useEffect } from "react"
import { Playlist } from "./playlist"
import { Controls } from "./controls"
import { SongInfo } from "./song-info"
import type { Song } from "@/lib/types"
import { defaultSongs } from "@/lib/data"

export default function MusicPlayer() {
  const [songs, setSongs] = useState<Song[]>(defaultSongs)
  const [currentSongIndex, setCurrentSongIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(0.7)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  const audioRef = useRef<HTMLAudioElement | null>(null)

  const currentSong = songs[currentSongIndex]

  useEffect(() => {
    // Create audio element
    if (!audioRef.current) {
      audioRef.current = new Audio()

      // Set up event listeners
      audioRef.current.addEventListener("timeupdate", updateProgress)
      audioRef.current.addEventListener("loadedmetadata", () => {
        if (audioRef.current) {
          setDuration(audioRef.current.duration)
        }
      })
      audioRef.current.addEventListener("ended", handleSongEnd)
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.removeEventListener("timeupdate", updateProgress)
        audioRef.current.removeEventListener("loadedmetadata", () => {})
        audioRef.current.removeEventListener("ended", handleSongEnd)
        audioRef.current.pause()
      }
    }
  }, [])

  // Effect to handle song changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.src = currentSong.url
      audioRef.current.load()

      if (isPlaying) {
        audioRef.current.play().catch((error) => {
          console.error("Error playing audio:", error)
          setIsPlaying(false)
        })
      }
    }
  }, [currentSong, currentSongIndex])

  // Effect to handle play/pause
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch((error) => {
          console.error("Error playing audio:", error)
          setIsPlaying(false)
        })
      } else {
        audioRef.current.pause()
      }
    }
  }, [isPlaying])

  // Effect to handle volume changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
    }
  }, [volume])

  const updateProgress = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime)
    }
  }

  const handleSongEnd = () => {
    playNextSong()
  }

  const togglePlay = () => {
    setIsPlaying(!isPlaying)
  }

  const playNextSong = () => {
    setCurrentSongIndex((prevIndex) => (prevIndex === songs.length - 1 ? 0 : prevIndex + 1))
    setIsPlaying(true)
  }

  const playPreviousSong = () => {
    setCurrentSongIndex((prevIndex) => (prevIndex === 0 ? songs.length - 1 : prevIndex - 1))
    setIsPlaying(true)
  }

  const handleVolumeChange = (newVolume: number) => {
    setVolume(newVolume)
  }

  const handleSeek = (value: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = value
      setCurrentTime(value)
    }
  }

  const handleSongSelect = (index: number) => {
    setCurrentSongIndex(index)
    setIsPlaying(true)
  }

  return (
    <div className="w-full max-w-4xl bg-gray-800 rounded-lg shadow-xl overflow-hidden">
      <div className="md:flex">
        {/* Left side - Playlist */}
        <div className="md:w-1/3 bg-gray-900 p-4">
          <Playlist songs={songs} currentSongIndex={currentSongIndex} onSongSelect={handleSongSelect} />
        </div>

        {/* Right side - Player */}
        <div className="md:w-2/3 p-6 flex flex-col">
          <SongInfo song={currentSong} isPlaying={isPlaying} />

          <Controls
            isPlaying={isPlaying}
            onTogglePlay={togglePlay}
            onPrevious={playPreviousSong}
            onNext={playNextSong}
            currentTime={currentTime}
            duration={duration}
            onSeek={handleSeek}
            volume={volume}
            onVolumeChange={handleVolumeChange}
          />
        </div>
      </div>
    </div>
  )
}
