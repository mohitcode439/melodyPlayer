"use client"

import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX } from "lucide-react"

interface ControlsProps {
  isPlaying: boolean
  onTogglePlay: () => void
  onPrevious: () => void
  onNext: () => void
  currentTime: number
  duration: number
  onSeek: (value: number) => void
  volume: number
  onVolumeChange: (value: number) => void
}

export function Controls({
  isPlaying,
  onTogglePlay,
  onPrevious,
  onNext,
  currentTime,
  duration,
  onSeek,
  volume,
  onVolumeChange,
}: ControlsProps) {
  // Format time in MM:SS
  const formatTime = (time: number) => {
    if (isNaN(time)) return "00:00"

    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)

    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
  }

  const handleSeekChange = (values: number[]) => {
    onSeek(values[0])
  }

  const handleVolumeChange = (values: number[]) => {
    onVolumeChange(values[0])
  }

  const toggleMute = () => {
    if (volume > 0) {
      onVolumeChange(0)
    } else {
      onVolumeChange(0.7)
    }
  }

  return (
    <div className="mt-auto pt-4">
      {/* Progress bar */}
      <div className="mb-4">
        <Slider
          value={[currentTime]}
          min={0}
          max={duration || 100}
          step={0.1}
          onValueChange={handleSeekChange}
          className="my-4"
        />
        <div className="flex justify-between text-xs text-gray-400">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Playback controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onPrevious}
            className="text-gray-300 hover:text-white hover:bg-gray-700"
          >
            <SkipBack size={24} />
            <span className="sr-only">Previous</span>
          </Button>

          <Button
            variant="default"
            size="icon"
            onClick={onTogglePlay}
            className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full h-12 w-12 flex items-center justify-center"
          >
            {isPlaying ? <Pause size={24} /> : <Play size={24} />}
            <span className="sr-only">{isPlaying ? "Pause" : "Play"}</span>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={onNext}
            className="text-gray-300 hover:text-white hover:bg-gray-700"
          >
            <SkipForward size={24} />
            <span className="sr-only">Next</span>
          </Button>
        </div>

        {/* Volume control */}
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleMute}
            className="text-gray-300 hover:text-white hover:bg-gray-700"
          >
            {volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
            <span className="sr-only">{volume === 0 ? "Unmute" : "Mute"}</span>
          </Button>

          <Slider value={[volume]} min={0} max={1} step={0.01} onValueChange={handleVolumeChange} className="w-24" />
        </div>
      </div>
    </div>
  )
}
