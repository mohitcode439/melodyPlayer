import MusicPlayer from "@/components/music-player"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white flex flex-col items-center justify-center p-4">
      <h1 className="text-3xl font-bold mb-8 text-center">React Music Player</h1>
      <MusicPlayer />
    </main>
  )
}
