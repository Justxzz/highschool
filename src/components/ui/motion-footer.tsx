"use client"

import * as React from "react"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { cn } from "@/lib/utils"

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger)

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800;900&display=swap');
.cinematic-footer-wrapper { font-family: 'Plus Jakarta Sans', sans-serif; -webkit-font-smoothing: antialiased; --pill-bg-1: color-mix(in oklch,var(--foreground) 3%,transparent); --pill-bg-2: color-mix(in oklch,var(--foreground) 1%,transparent); --pill-shadow: color-mix(in oklch,var(--background) 50%,transparent); --pill-highlight: color-mix(in oklch,var(--foreground) 10%,transparent); --pill-inset-shadow: color-mix(in oklch,var(--background) 80%,transparent); --pill-border: color-mix(in oklch,var(--foreground) 8%,transparent); --pill-bg-1-hover: color-mix(in oklch,var(--foreground) 8%,transparent); --pill-bg-2-hover: color-mix(in oklch,var(--foreground) 2%,transparent); --pill-border-hover: color-mix(in oklch,var(--foreground) 20%,transparent); --pill-shadow-hover: color-mix(in oklch,var(--background) 70%,transparent); --pill-highlight-hover: color-mix(in oklch,var(--foreground) 20%,transparent); }
@keyframes footer-breathe { from { transform: translate(-50%,-50%) scale(1); opacity:.6 } to { transform: translate(-50%,-50%) scale(1.1); opacity:1 } }
@keyframes footer-scroll-marquee { from { transform:translateX(0) } to { transform:translateX(-50%) } }
@keyframes footer-heartbeat { 0%,100% { transform:scale(1); filter:drop-shadow(0 0 5px color-mix(in oklch,var(--destructive) 50%,transparent)) } 15%,45% { transform:scale(1.2); filter:drop-shadow(0 0 10px color-mix(in oklch,var(--destructive) 80%,transparent)) } 30% { transform:scale(1) } }
.animate-footer-breathe { animation:footer-breathe 8s ease-in-out infinite alternate }
.animate-footer-scroll-marquee { animation:footer-scroll-marquee 40s linear infinite }
.animate-footer-heartbeat { animation:footer-heartbeat 2s cubic-bezier(.25,1,.5,1) infinite }
.footer-bg-grid { background-size:60px 60px; background-image:linear-gradient(to right,color-mix(in oklch,var(--foreground) 3%,transparent) 1px,transparent 1px),linear-gradient(to bottom,color-mix(in oklch,var(--foreground) 3%,transparent) 1px,transparent 1px); mask-image:linear-gradient(to bottom,transparent,black 30%,black 70%,transparent); -webkit-mask-image:linear-gradient(to bottom,transparent,black 30%,black 70%,transparent) }
.footer-aurora { background:radial-gradient(circle at 50% 50%,color-mix(in oklch,var(--primary) 15%,transparent),color-mix(in oklch,var(--secondary) 15%,transparent) 40%,transparent 70%) }
.footer-glass-pill { background:linear-gradient(145deg,var(--pill-bg-1),var(--pill-bg-2)); box-shadow:0 10px 30px -10px var(--pill-shadow),inset 0 1px 1px var(--pill-highlight),inset 0 -1px 2px var(--pill-inset-shadow); border:1px solid var(--pill-border); backdrop-filter:blur(16px); -webkit-backdrop-filter:blur(16px); transition:all .4s cubic-bezier(.16,1,.3,1) }
.footer-glass-pill:hover { background:linear-gradient(145deg,var(--pill-bg-1-hover),var(--pill-bg-2-hover)); border-color:var(--pill-border-hover); box-shadow:0 20px 40px -10px var(--pill-shadow-hover),inset 0 1px 1px var(--pill-highlight-hover); color:var(--foreground) }
.footer-giant-bg-text { font-size:26vw; line-height:.75; font-weight:900; letter-spacing:-.05em; color:transparent; -webkit-text-stroke:1px color-mix(in oklch,var(--foreground) 5%,transparent); background:linear-gradient(180deg,color-mix(in oklch,var(--foreground) 10%,transparent),transparent 60%); -webkit-background-clip:text; background-clip:text }
.footer-text-glow { background:linear-gradient(180deg,var(--foreground),color-mix(in oklch,var(--foreground) 40%,transparent)); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; filter:drop-shadow(0 0 20px color-mix(in oklch,var(--foreground) 15%,transparent)) }
@media (prefers-reduced-motion: reduce) { .animate-footer-breathe,.animate-footer-scroll-marquee,.animate-footer-heartbeat { animation-duration:.01ms; animation-iteration-count:1 } }
`

type MagneticButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & { as?: React.ElementType }

const MagneticButton = React.forwardRef<HTMLElement, MagneticButtonProps>(
  ({ className, children, as: Component = "button", ...props }, forwardedRef) => {
    const localRef = useRef<HTMLElement>(null)

    useEffect(() => {
      const element = localRef.current
      if (!element) return
      const move = (event: MouseEvent) => {
        const rect = element.getBoundingClientRect()
        const x = event.clientX - rect.left - rect.width / 2
        const y = event.clientY - rect.top - rect.height / 2
        gsap.to(element, { x: x * 0.4, y: y * 0.4, rotationX: -y * 0.15, rotationY: x * 0.15, scale: 1.05, ease: "power2.out", duration: 0.4 })
      }
      const leave = () => gsap.to(element, { x: 0, y: 0, rotationX: 0, rotationY: 0, scale: 1, ease: "elastic.out(1, 0.3)", duration: 1.2 })
      element.addEventListener("mousemove", move)
      element.addEventListener("mouseleave", leave)
      return () => { element.removeEventListener("mousemove", move); element.removeEventListener("mouseleave", leave); gsap.killTweensOf(element) }
    }, [])

    return (
      <Component
        ref={(node: HTMLElement | null) => {
          localRef.current = node
          if (typeof forwardedRef === "function") forwardedRef(node)
          else if (forwardedRef) forwardedRef.current = node
        }}
        className={cn("cursor-pointer", className)}
        {...props}
      >
        {children}
      </Component>
    )
  },
)
MagneticButton.displayName = "MagneticButton"

const MarqueeItem = () => (
  <div className="flex items-center space-x-12 px-6">
    <span>NACHAPHON BOONTHONG</span><span className="text-primary/60">✦</span>
    <span>NACHAPHON BOONTHONG</span><span className="text-secondary/60">✦</span>
    <span>NACHAPHON BOONTHONG</span><span className="text-primary/60">✦</span>
    <span>NACHAPHON BOONTHONG</span><span className="text-secondary/60">✦</span>
    <span>NACHAPHON BOONTHONG</span><span className="text-primary/60">✦</span>
  </div>
)

export function CinematicFooter() {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const giantTextRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const linksRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!wrapperRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(giantTextRef.current, { y: "10vh", scale: 0.8, opacity: 0 }, { y: "0vh", scale: 1, opacity: 1, ease: "power1.out", scrollTrigger: { trigger: wrapperRef.current, start: "top 80%", end: "bottom bottom", scrub: 1 } })
      gsap.fromTo([headingRef.current, linksRef.current], { y: 50, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.15, ease: "power3.out", scrollTrigger: { trigger: wrapperRef.current, start: "top 40%", end: "bottom bottom", scrub: 1 } })
    }, wrapperRef)
    return () => ctx.revert()
  }, [])

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />
      <div ref={wrapperRef} className="relative h-screen w-full" style={{ clipPath: "polygon(0 0,100% 0,100% 100%,0 100%)" }}>
        <footer className="cinematic-footer-wrapper fixed bottom-0 left-0 z-0 flex h-screen w-full flex-col justify-between overflow-hidden bg-background text-foreground">
          <div className="footer-aurora animate-footer-breathe pointer-events-none absolute top-1/2 left-1/2 z-0 h-[60vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 rounded-[50%] blur-[80px]" />
          <div className="pointer-events-none absolute bottom-[-12vh] left-1/2 z-0 h-[65vh] w-[72vw] -translate-x-1/2 rounded-[50%] blur-[42px]" style={{ background: "radial-gradient(ellipse at 50% 100%, rgba(255,255,255,0.48) 0%, rgba(255,255,255,0.24) 22%, rgba(255,255,255,0.08) 42%, transparent 62%)" }} />
          <div className="footer-bg-grid pointer-events-none absolute inset-0 z-0" />
          <div ref={giantTextRef} className="footer-giant-bg-text pointer-events-none absolute -bottom-[5vh] left-1/2 z-0 -translate-x-1/2 select-none whitespace-nowrap">TONKLA</div>
          <div className="absolute top-12 left-0 z-10 w-full -rotate-2 scale-110 overflow-hidden border-y border-border/50 bg-background/60 py-4 shadow-2xl backdrop-blur-md">
            <div className="animate-footer-scroll-marquee flex w-max text-xs font-bold tracking-[0.3em] text-muted-foreground uppercase md:text-sm"><MarqueeItem /><MarqueeItem /></div>
          </div>
          <div className="relative z-10 mx-auto mt-20 flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6">
            <h2 ref={headingRef} className="footer-text-glow mb-12 text-center text-5xl font-black tracking-tighter md:text-8xl">Ready to begin?</h2>
            <div ref={linksRef} className="flex w-full flex-col items-center gap-6">
              <div className="flex w-full flex-wrap justify-center gap-4">
                <MagneticButton as="a" href={`${import.meta.env.BASE_URL}?page=about`} aria-label="About me" className="footer-glass-pill group relative flex items-center justify-center gap-4 rounded-full px-10 py-5 text-sm font-bold text-foreground md:text-base">
                  <span aria-hidden="true" className="invisible flex items-center gap-3 whitespace-nowrap"><span className="text-xl"></span>Download iOS</span>
                  <span aria-hidden="true" className="invisible flex items-center gap-3 whitespace-nowrap"><span className="text-xl">▶</span>Download Android</span>
                  <span className="absolute">About me</span>
                </MagneticButton>
              </div>
              <div className="mt-2 flex w-full flex-wrap justify-center gap-3 md:gap-6">
                {[{ label: "Music", href: `${import.meta.env.BASE_URL}?page=music` }, { label: "Games", href: `${import.meta.env.BASE_URL}?page=games` }, { label: "FriendShip", href: `${import.meta.env.BASE_URL}?page=friendship` }].map(({ label, href }) => <MagneticButton key={label} as="a" href={href} className="footer-glass-pill flex w-44 items-center justify-center rounded-full px-6 py-3 text-xs font-medium text-muted-foreground md:text-sm">{label}</MagneticButton>)}
              </div>
            </div>
          </div>
          <div className="relative z-20 flex w-full flex-col items-center justify-between gap-6 px-6 pb-8 md:flex-row md:px-12">
            <div className="order-2 text-[10px] font-semibold tracking-widest text-muted-foreground uppercase md:order-1 md:text-xs">606 | 18</div>
            <div className="footer-glass-pill order-1 flex cursor-default items-center gap-2 rounded-full border-border/50 px-6 py-3 md:order-3"><span className="text-[10px] font-bold tracking-widest text-muted-foreground uppercase md:text-xs">Made by Me</span></div>
            <MagneticButton as="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top" className="footer-glass-pill group order-3 flex h-12 w-12 items-center justify-center rounded-full text-muted-foreground hover:text-foreground md:order-2"><svg className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg></MagneticButton>
          </div>
        </footer>
      </div>
    </>
  )
}
