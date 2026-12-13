import { CinematicFooter } from "@/components/ui/motion-footer"
import { useEffect, useRef, useState } from "react"
import CanvasText from "@/components/ui/canvas-text"

const tracks = [
  { title: "小孩", artist: "蒋孜怡", mood: "Chinese", duration: "YouTube", youtubeId: "V_8AHsblHg0", color: "from-rose-300/30 via-orange-400/10 to-transparent" },
  { title: "我们俩 (RNB律动版)", artist: "极音阁", mood: "Chinese", duration: "YouTube", youtubeId: "JtyqYjFZi_g", color: "from-amber-300/30 via-rose-400/10 to-transparent" },
  { title: "该死的爱情", artist: "胡66", mood: "Chinese", duration: "YouTube", youtubeId: "RU8C26hIrxQ", color: "from-red-300/30 via-pink-400/10 to-transparent" },
  { title: "云和雨", artist: "WiFi歪歪", mood: "Chinese", duration: "YouTube", youtubeId: "aHWdtAF9LKQ", color: "from-blue-300/30 via-cyan-400/10 to-transparent" },
  { title: "零距离的思念", artist: "Release", mood: "Chinese", duration: "YouTube", youtubeId: "BSjvBAcshXw", color: "from-violet-300/30 via-fuchsia-400/10 to-transparent" },
  { title: "跳楼机", artist: "LBI", mood: "Chinese", duration: "YouTube", youtubeId: "HegSBovl24I", color: "from-indigo-300/30 via-blue-400/10 to-transparent" },
  { title: "沉溺（你让我的心不再结冰）", artist: "邹沛沛", mood: "Chinese", duration: "YouTube", youtubeId: "obCmHh0aTFk", color: "from-teal-300/30 via-emerald-400/10 to-transparent" },
  { title: "烂片剧情", artist: "LBI", mood: "Chinese", duration: "YouTube", youtubeId: "n49Zi0fIGlA", color: "from-fuchsia-300/30 via-purple-400/10 to-transparent" },
  { title: "沦陷（Sink Into）", artist: "JuggShots_RADI8", mood: "Chinese", duration: "YouTube", youtubeId: "OPN92RL6tBY", color: "from-sky-300/30 via-violet-400/10 to-transparent" },
  { title: "苦茶子", artist: "Starling8", mood: "Chinese", duration: "YouTube", youtubeId: "FrIbGkDKsH8", color: "from-lime-300/30 via-amber-400/10 to-transparent" },
  { title: "เพลงนี้ผมเขียนให้เธอ", artist: "Ponderingbaby", mood: "Thai", duration: "YouTube", youtubeId: "yiUSvbDRR4o", color: "from-rose-300/30 via-purple-400/10 to-transparent" },
  { title: "อีกแล้ว (ft. Jigsaw)", artist: "MEYOU", mood: "Thai", duration: "YouTube", youtubeId: "_t0OKDaZLUw", color: "from-amber-300/30 via-orange-400/10 to-transparent" },
  { title: "ไม่รักดีกว่า", artist: "Z9", mood: "Thai", duration: "YouTube", youtubeId: "RrWFlqoWIHY", color: "from-sky-300/30 via-blue-400/10 to-transparent" },
  { title: "ดาวตก (Wish)", artist: "WANYAi feat. Z9", mood: "Thai", duration: "YouTube", youtubeId: "FbrH6dDPERI", color: "from-indigo-300/30 via-violet-400/10 to-transparent" },
  { title: "นิโคติน (Nicotine)", artist: "Mirrr", mood: "Thai", duration: "YouTube", youtubeId: "UZArRYkAQzw", color: "from-fuchsia-300/30 via-pink-400/10 to-transparent" },
  { title: "ที่สุดเลย", artist: "RIFLE x SARAN", mood: "Thai", duration: "YouTube", youtubeId: "qzlm6w6ajj8", color: "from-emerald-300/30 via-teal-400/10 to-transparent" },
  { title: "อิจฉา", artist: "MEYOU", mood: "Thai", duration: "YouTube", youtubeId: "iNUmCIOBs04", color: "from-yellow-300/30 via-amber-400/10 to-transparent" },
  { title: "ทางของฝุ่น (Dust)", artist: "Atom ชนกันต์", mood: "Thai", duration: "YouTube", youtubeId: "EEocnHtllJ8", color: "from-zinc-300/30 via-slate-400/10 to-transparent" },
  { title: "PLEASE", artist: "Atom ชนกันต์", mood: "Thai", duration: "YouTube", youtubeId: "GYpzzbVRrsk", color: "from-cyan-300/30 via-sky-400/10 to-transparent" },
  { title: "ไม่ได้เลวขนาดนั้น", artist: "PORZAX", mood: "Thai", duration: "YouTube", youtubeId: "pTQiOMm_53Y", color: "from-lime-300/30 via-green-400/10 to-transparent" },
]

function MusicPage() {
  const [category, setCategory] = useState("All")
  const [activeTrack, setActiveTrack] = useState(tracks[0])
  const [isPlaying, setIsPlaying] = useState(false)
  const [hasStarted, setHasStarted] = useState(false)
  const playerRef = useRef<HTMLIFrameElement>(null)
  const categories = ["All", "Chinese", "Thai", "Energy"]
  const visibleTracks = category === "All" ? tracks : tracks.filter((track) => track.mood === category)
  const chooseTrack = (track: (typeof tracks)[number]) => {
    setActiveTrack(track)
    setHasStarted(true)
    setIsPlaying(true)
  }
  const togglePlayback = () => {
    if (!hasStarted) {
      setHasStarted(true)
      setIsPlaying(true)
      return
    }
    const command = isPlaying ? "pauseVideo" : "playVideo"
    playerRef.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func: command, args: [] }), "https://www.youtube-nocookie.com")
    setIsPlaying((playing) => !playing)
  }
  const stepTrack = (direction: number) => {
    const currentIndex = tracks.findIndex((track) => track.title === activeTrack.title)
    const nextIndex = (currentIndex + direction + tracks.length) % tracks.length
    chooseTrack(tracks[nextIndex])
  }

  return (
    <main className="cinematic-footer-wrapper relative min-h-screen overflow-hidden bg-background text-foreground">
      <a href={`${import.meta.env.BASE_URL}#ready-to-begin`} className="absolute top-6 right-6 z-20 rounded-full border border-foreground/10 bg-background/70 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur-md transition-colors hover:bg-foreground/10">
        Home
      </a>
      <div className="pointer-events-none absolute top-[30rem] left-1/2 h-[60vh] w-[80vw] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(circle_at_50%_50%,color-mix(in_oklch,var(--primary)_15%,transparent),color-mix(in_oklch,var(--secondary)_15%,transparent)_40%,transparent_70%)] blur-[80px]" />
      <div className="pointer-events-none absolute inset-0 opacity-70" style={{ backgroundSize: "60px 60px", backgroundImage: "linear-gradient(to right,color-mix(in oklch,var(--foreground) 3%,transparent) 1px,transparent 1px),linear-gradient(to bottom,color-mix(in oklch,var(--foreground) 3%,transparent) 1px,transparent 1px)", maskImage: "linear-gradient(to bottom,transparent,black 20%,black 80%,transparent)" }} />

      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-28 pb-36 md:px-10">
        <header className="mb-12 flex flex-col gap-5 md:mb-16 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <p className="mb-4 flex items-center gap-3 text-xs font-bold tracking-[0.35em] text-muted-foreground uppercase"><span className="h-px w-8 bg-primary/60" />Personal archive · 01</p>
            <h1 className="music-page-title whitespace-nowrap text-4xl leading-[0.9] sm:text-5xl md:text-7xl xl:text-8xl">My Soundtrack</h1>
            <p className="mt-5 max-w-lg text-sm leading-6 text-muted-foreground md:text-base">A little space for every song that feels like home.</p>
          </div>
          <div className="hidden self-start items-center gap-3 rounded-full border border-border/70 bg-background/50 px-4 py-2 text-xs tracking-widest text-muted-foreground uppercase backdrop-blur-md sm:flex"><span className="h-2 w-2 animate-pulse rounded-full bg-primary" /> Curated by Tonkla</div>
        </header>

        <section className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-background/60 p-7 shadow-2xl backdrop-blur-xl md:p-10">
            <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${activeTrack.color}`} />
            <div className="pointer-events-none absolute -right-8 -bottom-24 select-none text-[16rem] leading-none font-black tracking-[-0.1em] text-foreground/[0.035]">♪</div>
            <div className="relative flex flex-col gap-5">
              <div className="flex items-center justify-between"><span className="rounded-full border border-border/70 bg-background/30 px-3 py-1.5 text-[10px] font-bold tracking-[0.25em] text-muted-foreground uppercase backdrop-blur-md">Featured track</span><span className="text-xs tracking-widest text-muted-foreground">{activeTrack.mood} mood</span></div>
              <div><p className="mb-2 text-xs font-semibold tracking-[0.25em] text-muted-foreground uppercase">On repeat</p><h2 className="text-3xl font-bold tracking-tight md:text-4xl">{activeTrack.title}</h2><p className="mt-2 text-sm text-muted-foreground">{activeTrack.artist}</p></div>
              <div className="aspect-video w-full overflow-hidden rounded-2xl border border-border/60 bg-black shadow-xl">
                {hasStarted ? <iframe key={activeTrack.youtubeId} ref={playerRef} src={`https://www.youtube-nocookie.com/embed/${activeTrack.youtubeId}?autoplay=1&controls=1&rel=0&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`} title={`${activeTrack.title} by ${activeTrack.artist}`} className="h-full w-full" allow="autoplay; encrypted-media; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /> : <button onClick={() => { setHasStarted(true); setIsPlaying(true) }} className="group relative h-full w-full" aria-label={`Play ${activeTrack.title}`}><img src={`https://img.youtube.com/vi/${activeTrack.youtubeId}/hqdefault.jpg`} alt={`${activeTrack.title} cover`} className="h-full w-full object-cover opacity-80 transition-opacity group-hover:opacity-100" /><span className="absolute inset-0 grid place-items-center bg-black/20 text-5xl text-white">▶</span></button>}
              </div>
              <p className="text-xs text-muted-foreground">Use the player above to listen here on the site.</p>
            </div>
          </div>

          <div className="rounded-[2rem] border border-border/70 bg-background/45 p-6 backdrop-blur-xl md:p-8">
            <div className="mb-6 flex items-end justify-between"><div><p className="text-xs font-bold tracking-[0.25em] text-muted-foreground uppercase">The collection</p><h2 className="mt-2 text-2xl font-bold tracking-tight">Songs for every mood</h2></div><span className="text-xs text-muted-foreground">{visibleTracks.length.toString().padStart(2, "0")} tracks</span></div>
            <div className="mb-6 flex flex-wrap gap-2">{categories.map((item) => <button key={item} onClick={() => setCategory(item)} aria-pressed={category === item} className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${category === item ? "border-foreground bg-foreground text-background" : "border-border/70 bg-background/40 text-muted-foreground hover:text-foreground"}`}>{item}</button>)}</div>
            <div className="space-y-2">{visibleTracks.map((track) => <button key={track.title} onClick={() => chooseTrack(track)} className={`group flex w-full items-center gap-4 rounded-2xl border p-3 text-left transition-colors ${activeTrack.title === track.title ? "border-border bg-foreground/[0.06]" : "border-transparent hover:border-border/70 hover:bg-foreground/[0.03]"}`}><span className={`flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border/50 bg-gradient-to-br ${track.color} text-lg`}>{track.youtubeId ? <img src={`https://img.youtube.com/vi/${track.youtubeId}/hqdefault.jpg`} alt={`${track.title} cover`} className="h-full w-full object-cover" loading="lazy" /> : "♫"}</span><span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold">{track.title}</span><span className="mt-1 block text-xs text-muted-foreground">{track.artist} · {track.mood}</span></span><span className="mr-1 text-xs tabular-nums text-muted-foreground">{track.duration}</span><span className="text-muted-foreground transition-colors group-hover:text-foreground">{activeTrack.title === track.title && isPlaying ? "Ⅱ" : "▶"}</span></button>)}</div>
          </div>
        </section>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-border/60 pt-5 text-[10px] font-semibold tracking-[0.22em] text-muted-foreground uppercase sm:flex-row"><span>Selected sounds · Tonkla</span><span>Take a moment. Press play.</span></div>
      </div>

      <div className="fixed right-0 bottom-0 left-0 z-30 px-4 pb-4 md:px-8 md:pb-6"><div className="mx-auto flex max-w-6xl items-center gap-4 rounded-2xl border border-border/70 bg-background/80 px-4 py-3 shadow-2xl backdrop-blur-2xl md:gap-6 md:px-6"><div className={`hidden h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-border/50 bg-gradient-to-br sm:block ${activeTrack.color}`}>{activeTrack.youtubeId && <img src={`https://img.youtube.com/vi/${activeTrack.youtubeId}/hqdefault.jpg`} alt={`${activeTrack.title} cover`} className="h-full w-full object-cover" />}</div><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{activeTrack.title}</p><p className="mt-0.5 truncate text-xs text-muted-foreground">{activeTrack.artist}</p></div><div className="flex items-center gap-3"><button onClick={() => stepTrack(-1)} aria-label="Previous track" className="hidden text-muted-foreground transition-colors hover:text-foreground sm:block">|◀</button><button onClick={togglePlayback} aria-label={isPlaying ? "Pause" : "Play"} className="flex h-10 w-10 items-center justify-center rounded-full border border-border/70 bg-foreground text-background">{isPlaying ? "Ⅱ" : "▶"}</button><button onClick={() => stepTrack(1)} aria-label="Next track" className="hidden text-muted-foreground transition-colors hover:text-foreground sm:block">▶|</button></div><div className="hidden text-xs tracking-widest text-muted-foreground uppercase md:block">On this site</div></div></div>
    </main>
  )
}

export function App() {
  const [headlineFontSize, setHeadlineFontSize] = useState(() => window.innerWidth < 640 ? 26 : window.innerWidth < 768 ? 36 : 48)
  useEffect(() => {
    const updateHeadlineSize = () => setHeadlineFontSize(window.innerWidth < 640 ? 26 : window.innerWidth < 768 ? 36 : 48)
    window.addEventListener("resize", updateHeadlineSize)
    return () => window.removeEventListener("resize", updateHeadlineSize)
  }, [])
  const isMusicPage =
    window.location.pathname.endsWith("/music") ||
    new URLSearchParams(window.location.search).get("page") === "music" ||
    window.location.hash.startsWith("#/music")

  useEffect(() => {
    if (isMusicPage || window.location.hash !== "#ready-to-begin") return
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.getElementById("ready-to-begin")?.scrollIntoView({ behavior: "smooth", block: "start" })
      })
    })
  }, [isMusicPage])

  if (isMusicPage) {
    return <MusicPage />
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <main className="relative z-10 flex min-h-[120vh] flex-col items-center justify-center rounded-b-3xl border-b border-border bg-background px-6 text-center shadow-2xl">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_center,color-mix(in_oklch,var(--foreground)_5%,transparent),transparent_60%)]" />
        <CanvasText
          text="NACHAPHON BOONTHONG"
          fontSize={headlineFontSize}
          fontWeight={700}
          density={2.2}
          scatter={72}
          loadDuration={0.9}
          morphDuration={1.5}
          magnetic={0.28}
          className="h-[180px] md:h-[220px]"
        />
        <div className="relative h-32 w-px bg-gradient-to-b from-muted-foreground to-transparent" />
      </main>
      <CinematicFooter />
    </div>
  )
}

export default App
