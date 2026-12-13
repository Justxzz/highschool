import { CinematicFooter } from "@/components/ui/motion-footer"
import { useEffect, useRef, useState } from "react"
import CanvasText from "@/components/ui/canvas-text"
import Formations, { type FormationCard } from "@/components/ui/gallery-morph"
import { Check, Copy, Gamepad2, Handshake, House, Music, UserRound } from "lucide-react"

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

const galleryCards: FormationCard[] = tracks.map((track) => ({
  title: track.title,
  category: track.mood,
  client: track.artist,
  year: "2026",
  blurb: `Play ${track.title} by ${track.artist} in the on-page player.`,
  image: `https://img.youtube.com/vi/${track.youtubeId}/hqdefault.jpg`,
}))

function PageIconBar() {
  const iconClass = "grid h-10 w-10 place-items-center rounded-full text-foreground/80 transition-colors hover:bg-foreground/[0.08] hover:text-foreground"
  return (
    <nav aria-label="Page shortcuts" className="absolute top-6 right-6 z-30 flex h-14 items-center gap-1 rounded-full border border-foreground/10 bg-background/70 px-3 shadow-xl backdrop-blur-xl sm:right-8 sm:top-8 sm:h-16 sm:gap-2 sm:px-4">
      <a href={import.meta.env.BASE_URL} aria-label="Home" title="Home" className={iconClass}><House size={21} strokeWidth={1.8} /></a>
      <a href={`${import.meta.env.BASE_URL}?page=music`} aria-label="Music" title="Music" className={iconClass}><Music size={21} strokeWidth={1.8} /></a>
      <a href={`${import.meta.env.BASE_URL}?page=games`} aria-label="Games" title="Games" className={iconClass}><Gamepad2 size={21} strokeWidth={1.8} /></a>
      <a href={`${import.meta.env.BASE_URL}?page=friendship`} aria-label="FriendShip" title="FriendShip" className={iconClass}><Handshake size={21} strokeWidth={1.8} /></a>
      <a href={`${import.meta.env.BASE_URL}?page=about`} aria-label="About me" title="About me" className={iconClass}><UserRound size={21} strokeWidth={1.8} /></a>
    </nav>
  )
}

function MusicPage() {
  const [activeTrack, setActiveTrack] = useState(tracks[0])
  const [isPlaying, setIsPlaying] = useState(false)
  const [hasStarted, setHasStarted] = useState(false)
  const [isShuffled, setIsShuffled] = useState(false)
  const [isRepeating, setIsRepeating] = useState(false)
  const playerRef = useRef<HTMLIFrameElement>(null)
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
    const nextIndex = isShuffled && direction > 0
      ? (currentIndex + 1 + Math.floor(Math.random() * (tracks.length - 1))) % tracks.length
      : (currentIndex + direction + tracks.length) % tracks.length
    chooseTrack(tracks[nextIndex])
  }

  return (
    <main className="cinematic-footer-wrapper relative min-h-screen overflow-hidden bg-background text-foreground">
      <PageIconBar />
      <div className="pointer-events-none absolute top-[30rem] left-1/2 h-[60vh] w-[80vw] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(circle_at_50%_50%,color-mix(in_oklch,var(--primary)_15%,transparent),color-mix(in_oklch,var(--secondary)_15%,transparent)_40%,transparent_70%)] blur-[80px]" />
      <div className="pointer-events-none absolute inset-0 opacity-70" style={{ backgroundSize: "60px 60px", backgroundImage: "linear-gradient(to right,color-mix(in oklch,var(--foreground) 3%,transparent) 1px,transparent 1px),linear-gradient(to bottom,color-mix(in oklch,var(--foreground) 3%,transparent) 1px,transparent 1px)", maskImage: "linear-gradient(to bottom,transparent,black 20%,black 80%,transparent)" }} />

      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-28 pb-16 md:px-10">
        <header className="mb-12 flex flex-col gap-5 md:mb-16 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <p className="mb-4 flex items-center gap-3 text-xs font-bold tracking-[0.35em] text-muted-foreground uppercase"><span className="h-px w-8 bg-primary/60" />Personal archive · 01</p>
            <h1 className="music-page-title whitespace-nowrap text-4xl leading-[0.9] sm:text-5xl md:text-7xl xl:text-8xl">My Soundtrack</h1>
            <p className="mt-5 max-w-lg text-sm leading-6 text-muted-foreground md:text-base">A little space for every song that feels like home.</p>
          </div>
          <div className="hidden self-start items-center gap-3 rounded-full border border-border/70 bg-background/50 px-4 py-2 text-xs tracking-widest text-muted-foreground uppercase backdrop-blur-md sm:flex"><span className="h-2 w-2 animate-pulse rounded-full bg-primary" /> Curated by Tonkla</div>
        </header>

        <section aria-label="Music gallery and player" className="overflow-hidden rounded-[2rem] border border-border/70 bg-background/35 shadow-xl backdrop-blur-xl">
          <Formations
            cards={galleryCards}
            formation="tilt"
            cardSize={0.9}
            radius={0.9}
            infoText="Drag or scroll to browse · Click a cover to play"
            onCardSelect={(_, index) => chooseTrack(tracks[index])}
            className="!h-[52vh] !min-h-[380px]"
          />
          <div className="grid gap-6 border-t border-border/60 bg-background/60 p-5 backdrop-blur-xl sm:p-7 md:grid-cols-[220px_minmax(0,1fr)] md:items-center">
            <div className="mx-auto w-full max-w-[220px]">
              <img src={`https://img.youtube.com/vi/${activeTrack.youtubeId}/hqdefault.jpg`} alt={`${activeTrack.title} cover`} className="aspect-square w-full rounded-2xl border border-border/60 object-cover shadow-xl" />
              <div className="mt-4 flex items-center justify-between text-muted-foreground">
                <button onClick={() => setIsShuffled((value) => !value)} aria-label="Shuffle" aria-pressed={isShuffled} className={`text-lg transition-colors hover:text-foreground ${isShuffled ? "text-foreground" : ""}`}>⤨</button>
                <button onClick={() => stepTrack(-1)} aria-label="Previous song" className="text-lg transition-colors hover:text-foreground">|◀</button>
                <button onClick={togglePlayback} aria-label={isPlaying ? "Pause song" : "Play song"} className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-foreground text-lg text-background transition-transform hover:scale-105">{isPlaying ? "Ⅱ" : "▶"}</button>
                <button onClick={() => stepTrack(1)} aria-label="Next song" className="text-lg transition-colors hover:text-foreground">▶|</button>
                <button onClick={() => setIsRepeating((value) => !value)} aria-label="Repeat" aria-pressed={isRepeating} className={`text-lg transition-colors hover:text-foreground ${isRepeating ? "text-foreground" : ""}`}>↻</button>
              </div>
            </div>
            <div className="min-w-0">
              <div className="mb-4 flex items-end justify-between gap-4">
                <div className="min-w-0"><p className="mb-2 text-[10px] font-bold tracking-[0.25em] text-muted-foreground uppercase">{activeTrack.mood} · Now playing</p><h2 className="truncate text-2xl font-bold tracking-tight sm:text-3xl">{activeTrack.title}</h2><p className="mt-1 truncate text-sm text-muted-foreground">{activeTrack.artist}</p></div>
                <span className="hidden shrink-0 text-xs tracking-widest text-muted-foreground uppercase sm:block">{isRepeating ? "Repeat on" : isShuffled ? "Shuffle on" : "On this site"}</span>
              </div>
              <div className="aspect-video min-h-[200px] w-full overflow-hidden rounded-2xl border border-border/60 bg-black shadow-xl">
                {hasStarted ? <iframe key={activeTrack.youtubeId} ref={playerRef} src={`https://www.youtube-nocookie.com/embed/${activeTrack.youtubeId}?autoplay=1&controls=1&rel=0&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`} title={`${activeTrack.title} by ${activeTrack.artist}`} className="h-full w-full" allow="autoplay; encrypted-media; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /> : <button onClick={() => { setHasStarted(true); setIsPlaying(true) }} className="group relative h-full w-full" aria-label={`Play ${activeTrack.title}`}><img src={`https://img.youtube.com/vi/${activeTrack.youtubeId}/hqdefault.jpg`} alt="" className="h-full w-full object-cover opacity-35 blur-sm transition-opacity group-hover:opacity-50" /><span className="absolute inset-0 grid place-items-center text-sm font-semibold text-white">Press play to listen here</span></button>}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

function AboutPage() {
  return (
    <main className="cinematic-footer-wrapper relative min-h-screen overflow-hidden bg-background text-foreground">
      <PageIconBar />
      <div className="pointer-events-none absolute top-[38rem] left-1/2 h-[60vh] w-[80vw] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(circle_at_50%_50%,color-mix(in_oklch,var(--primary)_15%,transparent),color-mix(in_oklch,var(--secondary)_15%,transparent)_40%,transparent_70%)] blur-[80px]" />
      <div className="pointer-events-none absolute inset-0 opacity-70" style={{ backgroundSize: "60px 60px", backgroundImage: "linear-gradient(to right,color-mix(in oklch,var(--foreground) 3%,transparent) 1px,transparent 1px),linear-gradient(to bottom,color-mix(in oklch,var(--foreground) 3%,transparent) 1px,transparent 1px)", maskImage: "linear-gradient(to bottom,transparent,black 20%,black 80%,transparent)" }} />

      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-28 pb-20 md:px-10">
        <header className="mb-12 flex flex-col gap-5 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-4 flex items-center gap-3 text-xs font-bold tracking-[0.35em] text-muted-foreground uppercase"><span className="h-px w-8 bg-primary/60" />Personal archive · 00</p>
            <h1 className="music-page-title text-5xl leading-[0.9] sm:text-6xl md:text-8xl">About me</h1>
            <p className="mt-5 max-w-lg text-sm leading-6 text-muted-foreground md:text-base">A little space for the person behind this archive.</p>
          </div>
          <span className="self-start rounded-full border border-border/70 bg-background/50 px-4 py-2 text-xs tracking-widest text-muted-foreground uppercase backdrop-blur-md">Profile · 00</span>
        </header>

        <section className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          <article className="@container relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-[2rem] border border-border/70 bg-background/55 p-7 shadow-2xl backdrop-blur-xl md:p-10">
            <div className="pointer-events-none absolute inset-x-0 bottom-0 select-none whitespace-nowrap text-center text-[min(24cqw,10rem)] leading-none font-black tracking-[-0.08em] text-foreground/[0.05]">TONKLA</div>
            <div className="relative flex items-center gap-4">
              <div className="grid h-16 w-16 place-items-center rounded-2xl border border-foreground/15 bg-gradient-to-br from-foreground/15 to-foreground/[0.02] text-xl font-black tracking-tight text-foreground shadow-xl">NB</div>
              <div><p className="text-[10px] font-bold tracking-[0.25em] text-muted-foreground uppercase">The person behind the page</p><p className="mt-1 text-sm text-muted-foreground">TONKLA</p></div>
            </div>
            <div className="relative mt-8 flex justify-center">
              <img src={`${import.meta.env.BASE_URL}about-nachaphon.png`} alt="Nachaphon Boonthong" className="aspect-[2/3] w-full max-w-[350px] rounded-2xl border border-border/70 object-cover shadow-2xl" />
            </div>
            <div className="relative mt-10">
              <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-muted-foreground uppercase">Name</p>
              <h2 className="text-3xl font-black tracking-tight md:text-5xl">NACHAPHON<br className="sm:hidden" /> BOONTHONG</h2>
              <p className="mt-5 max-w-md text-sm leading-6 text-muted-foreground">This is my personal corner—an archive for music, games, and the people around me.</p>
            </div>
            <span className="relative mt-10 text-[10px] font-semibold tracking-[0.25em] text-muted-foreground uppercase">Personal archive · 00</span>
          </article>

          <section aria-labelledby="education-heading" className="flex flex-col gap-3 rounded-[2rem] border border-border/70 bg-background/40 p-5 backdrop-blur-xl md:p-7">
            <h2 id="education-heading" className="mb-2 px-2 text-xs font-bold tracking-[0.25em] text-muted-foreground uppercase">Education</h2>
            {[
              { name: "โรงเรียนอุดมวิทยา", image: "school-udomwittaya.png" },
              { name: "โรงเรียนธรรมศาสตร์คลองหลวงวิทยาคม", image: "school-thammasat-khlong-luang.png" },
              { name: "โรงเรียนสวนกุหลาบวิทยาลัย รังสิต", image: "school-suan-kularb-rangsit.png" },
            ].map((school) => (
              <div key={school.name} className="flex flex-1 items-center gap-4 rounded-2xl border border-border/50 bg-background/35 p-4 sm:gap-5 sm:p-5">
                <div className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-xl p-1.5 sm:h-24 sm:w-24">
                  <img src={`${import.meta.env.BASE_URL}${school.image}`} alt={`ตรา${school.name}`} className="h-full w-full object-contain" />
                </div>
                <h3 className="text-base font-semibold leading-relaxed sm:text-lg">{school.name}</h3>
              </div>
            ))}
          </section>
        </section>
      </div>
    </main>
  )
}

function GamesPage() {
  const [copied, setCopied] = useState(false)

  const copyPlayerName = async () => {
    await navigator.clipboard.writeText("prx.something")
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <main className="cinematic-footer-wrapper relative min-h-screen overflow-hidden bg-background text-foreground">
      <PageIconBar />
      <div className="pointer-events-none absolute top-[28rem] left-1/2 h-[65vh] w-[85vw] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(circle_at_50%_50%,color-mix(in_oklch,var(--primary)_16%,transparent),color-mix(in_oklch,var(--secondary)_15%,transparent)_42%,transparent_72%)] blur-[90px]" />
      <div className="pointer-events-none absolute inset-0 opacity-70" style={{ backgroundSize: "60px 60px", backgroundImage: "linear-gradient(to right,color-mix(in oklch,var(--foreground) 3%,transparent) 1px,transparent 1px),linear-gradient(to bottom,color-mix(in oklch,var(--foreground) 3%,transparent) 1px,transparent 1px)", maskImage: "linear-gradient(to bottom,transparent,black 20%,black 80%,transparent)" }} />

      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-28 pb-20 md:px-10">
        <header className="mb-12 flex flex-col gap-5 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-4 flex items-center gap-3 text-xs font-bold tracking-[0.35em] text-muted-foreground uppercase"><span className="h-px w-8 bg-primary/60" />Personal archive · 02</p>
            <h1 className="music-page-title text-5xl leading-[0.9] sm:text-6xl md:text-8xl">Games</h1>
            <p className="mt-5 max-w-lg text-sm leading-6 text-muted-foreground md:text-base">A space for play, discovery, and good stories.</p>
          </div>
          <span className="self-start rounded-full border border-border/70 bg-background/50 px-4 py-2 text-xs tracking-widest text-muted-foreground uppercase backdrop-blur-md">Game shelf · 02</span>
        </header>

        <section aria-label="Games profile" className="relative mx-auto mt-4 max-w-5xl">
          <div className="pointer-events-none absolute -inset-8 rounded-[3rem] bg-[radial-gradient(ellipse_at_center,color-mix(in_oklch,var(--primary)_14%,transparent),transparent_70%)] blur-2xl" />
          <img
            src={`${import.meta.env.BASE_URL}games-profile.png`}
            alt="ภาพโปรไฟล์ผู้เล่นเกม"
            className="relative mx-auto block h-auto w-full rounded-2xl border border-border/70 shadow-2xl shadow-black/40 md:rounded-[2rem]"
          />
          <div className="relative mt-5 flex items-center justify-center gap-3">
            <p className="text-sm font-semibold tracking-[0.2em] text-muted-foreground sm:text-base">prx.something</p>
            <button
              type="button"
              onClick={copyPlayerName}
              aria-label={copied ? "คัดลอกชื่อแล้ว" : "คัดลอกชื่อ prx.something"}
              className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/50 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-foreground/30 hover:bg-foreground/[0.06] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/50"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </section>
      </div>
    </main>
  )
}

function FriendshipPage() {
  return (
    <main className="cinematic-footer-wrapper relative min-h-screen overflow-hidden bg-background text-foreground">
      <PageIconBar />
      <div className="pointer-events-none absolute top-[32rem] left-1/2 h-[65vh] w-[85vw] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(circle_at_50%_50%,color-mix(in_oklch,var(--primary)_16%,transparent),color-mix(in_oklch,var(--secondary)_15%,transparent)_42%,transparent_72%)] blur-[90px]" />
      <div className="pointer-events-none absolute inset-0 opacity-70" style={{ backgroundSize: "60px 60px", backgroundImage: "linear-gradient(to right,color-mix(in oklch,var(--foreground) 3%,transparent) 1px,transparent 1px),linear-gradient(to bottom,color-mix(in oklch,var(--foreground) 3%,transparent) 1px,transparent 1px)", maskImage: "linear-gradient(to bottom,transparent,black 20%,black 80%,transparent)" }} />

      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-28 pb-20 md:px-10">
        <header className="mb-12 flex flex-col gap-5 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-4 flex items-center gap-3 text-xs font-bold tracking-[0.35em] text-muted-foreground uppercase"><span className="h-px w-8 bg-primary/60" />Personal archive · 03</p>
            <h1 className="music-page-title text-5xl leading-[0.9] sm:text-6xl md:text-8xl">FriendShip</h1>
            <p className="mt-5 max-w-lg text-sm leading-6 text-muted-foreground md:text-base">A little space for the people and moments that make life brighter.</p>
          </div>
          <span className="self-start rounded-full border border-border/70 bg-background/50 px-4 py-2 text-xs tracking-widest text-muted-foreground uppercase backdrop-blur-md">Good company · 03</span>
        </header>

        <section aria-label="Friendship archive" className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <article className="@container relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[2rem] border border-border/70 bg-background/50 p-7 shadow-2xl backdrop-blur-xl md:min-h-[390px] md:p-10">
            <div className="pointer-events-none absolute -right-8 -bottom-10 select-none text-[min(40cqw,20rem)] leading-none font-black tracking-[-0.1em] text-foreground/[0.035]">US</div>
            <div className="relative flex items-center gap-4">
              <span className="grid h-14 w-14 place-items-center rounded-2xl border border-foreground/15 bg-gradient-to-br from-foreground/15 to-foreground/[0.02] text-foreground shadow-xl"><Handshake size={26} strokeWidth={1.7} /></span>
              <div><p className="text-[10px] font-bold tracking-[0.25em] text-muted-foreground uppercase">The people around me</p><p className="mt-1 text-sm text-muted-foreground">A place for connection</p></div>
            </div>
            <div className="relative mt-12">
              <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-muted-foreground uppercase">Better together</p>
              <h2 className="max-w-lg text-4xl leading-[0.95] font-black tracking-tight sm:text-5xl md:text-6xl">Good people.<br />Good memories.</h2>
              <p className="mt-5 max-w-md text-sm leading-6 text-muted-foreground md:text-base">A corner of my space for friendship, shared moments, and the little things worth remembering.</p>
            </div>
            <div className="relative mt-10 flex items-center justify-between border-t border-border/60 pt-5 text-[10px] font-semibold tracking-[0.22em] text-muted-foreground uppercase">
              <span>Personal archive · 03</span><span>Made for good company <span className="ml-1 text-foreground">✦</span></span>
            </div>
          </article>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {[
              { index: "01", title: "People", detail: "The ones who make it matter", symbol: "♡" },
              { index: "02", title: "Moments", detail: "Little things worth keeping", symbol: "✦" },
              { index: "03", title: "Memories", detail: "Stories we share together", symbol: "∞" },
            ].map((item) => (
              <article key={item.index} className="group relative flex min-h-[112px] items-center gap-4 overflow-hidden rounded-2xl border border-border/60 bg-background/40 p-5 backdrop-blur-xl transition-colors hover:border-foreground/20 hover:bg-foreground/[0.04] md:p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-border/70 bg-background/60 text-2xl text-foreground/80">{item.symbol}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[10px] font-bold tracking-[0.2em] text-muted-foreground uppercase">Archive · {item.index}</span>
                  <span className="mt-1 block text-lg font-bold">{item.title}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">{item.detail}</span>
                </span>
                <span className="text-lg text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-foreground">↗</span>
              </article>
            ))}
          </div>
        </section>
      </div>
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
  const page = new URLSearchParams(window.location.search).get("page")
  if (page === "about") return <AboutPage />
  if (page === "games") return <GamesPage />
  if (page === "friendship") return <FriendshipPage />
  if (isMusicPage) {
    return <MusicPage />
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <main className="relative z-10 flex min-h-[120vh] flex-col items-center justify-center rounded-b-3xl border-b border-border bg-background px-6 text-center shadow-2xl">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_center,color-mix(in_oklch,var(--foreground)_5%,transparent),transparent_60%)]" />
        <CanvasText
          text="WELCOME TO MY SPACE"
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
