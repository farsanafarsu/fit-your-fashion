"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { PlaceholderTag } from "../ui/primitives";

// The Atelier: pinned; three chapters, each a photograph in the lit arch beside its words.
// thread → a macro of embroidery, hand → hand-set beading, hour → the finished gown, worn.
// `zoom`/`at` crop the photo to its detail (transform-origin), so no extra image files are needed.
const FRAMES = [
  { k: "I", title: "The thread", text: "Mulberry silk and Chanderi, chosen by hand for how they hold light.", src: "/products/rani-cape-drape.webp", w: 900, h: 1350, zoom: 2.3, at: "52% 30%", alt: "Close-up of gold and pink embroidery on a silk bodice" },
  { k: "II", title: "The hand", text: "Each bead is set, and each bias seam finished, by a single maker.", src: "/products/noir-constellation-gown.webp", w: 900, h: 1350, zoom: 2.1, at: "44% 46%", alt: "Close-up of hand-set black beading on sheer tulle" },
  { k: "III", title: "The hour", text: "A piece is ready when it moves like it has always existed.", src: "/hero/model-gown.webp", w: 504, h: 1204, zoom: 1, at: "50% 50%", alt: "Model in the lavender satin gown with a hand-beaded pearl cape", worn: true },
];

export default function Craft() {
  const root = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const texts = gsap.utils.toArray(".cr-text"), pics = gsap.utils.toArray(".cr-pic"), dots = gsap.utils.toArray(".cr-dot");
        gsap.set(texts.slice(1), { autoAlpha: 0, y: 40 });
        gsap.set(pics.slice(1), { clipPath: "inset(100% 0% 0% 0%)" });
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "+=" + window.innerHeight * 1.8, pin: true, scrub: 0.6 } });
        FRAMES.forEach((_, i) => {
          tl.fromTo(pics[i].querySelector(".cr-push"), { scale: 1.12 }, { scale: 1, duration: 1.4, ease: "none" }, Math.max(0, i - 0.2)); // slow push-in
          if (!i) return;
          tl.to(texts[i - 1], { autoAlpha: 0, y: -40, duration: 0.5 }, i)
            .to(pics[i], { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "power2.inOut" }, i)
            .to(texts[i], { autoAlpha: 1, y: 0, duration: 0.6 }, i + 0.25)
            .to(dots[i - 1], { opacity: 0.35, duration: 0.3 }, i)
            .to(dots[i], { opacity: 1, duration: 0.3 }, i);
        });
        tl.to({}, { duration: 0.6 });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div>
      {/* own wrapper: GSAP inserts its pin-spacer here, outside React's sibling list */}
      <section id="story" ref={root} data-chapter="#1E1530" className="on-dark relative overflow-hidden text-pearl md:h-screen motion-reduce:h-auto" aria-labelledby="cr-h">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_70%_at_28%_55%,rgba(110,79,168,.42),transparent_70%)]" aria-hidden />

        <div className="relative mx-auto grid h-full max-w-[1400px] items-center gap-10 px-[var(--gutter)] py-24 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] md:gap-[6vw] md:py-0">
          {/* the lit arch, one photograph per chapter */}
          <div className="relative mx-auto aspect-[3/4] w-[min(78vw,400px)] md:h-[76svh] md:w-auto">
            <div className="absolute -inset-3 rounded-t-full border border-lavender/40 shadow-[0_0_80px_rgba(201,182,228,.25)]" aria-hidden />
            <div className="absolute inset-0 overflow-hidden rounded-t-full bg-plum-2">
              {FRAMES.map((f, i) => (
                <div key={f.k} className={`cr-pic absolute inset-0 ${i < FRAMES.length - 1 ? "motion-reduce:hidden" : ""}`}>
                  <div className={`cr-push absolute inset-0 ${f.worn ? "bg-[radial-gradient(ellipse_70%_60%_at_50%_60%,#b79be0,#4a3778_75%)]" : ""}`}>
                    <div className="absolute inset-0" style={{ transform: `scale(${f.zoom})`, transformOrigin: f.at }}>
                      <Image src={f.src} alt={f.alt} fill sizes="(max-width: 768px) 78vw, 34vw" className={f.worn ? "object-contain object-bottom pt-[8%]" : "object-cover"} style={{ objectPosition: f.at }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <PlaceholderTag className="-bottom-7 left-0 text-mist/60">Atelier stills placeholder</PlaceholderTag>
          </div>

          {/* the words */}
          <div>
            <p className="label text-lavender">The Atelier</p>
            <h2 id="cr-h" className="sr-only">How every piece is made</h2>
            <div className="relative mt-6 grid md:mt-8">
              {FRAMES.map((f) => (
                <div key={f.k} className="cr-text [grid-area:1/1] motion-reduce:mb-12 motion-reduce:[grid-area:auto]">
                  <span className="display-i block text-[20vw] leading-none text-lavender/35 sm:text-[12vw] md:text-[min(8vw,15svh)]">{f.k}</span>
                  <h3 className="display -mt-[0.35em] text-[13vw] leading-[0.95] sm:text-[9vw] md:text-[min(5.6vw,11svh)]">{f.title}</h3>
                  <p className="mt-6 max-w-sm text-[16px] leading-relaxed text-mist/80">{f.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 hidden items-center gap-3 md:flex motion-reduce:hidden" aria-hidden>
              {FRAMES.map((f, i) => (
                <span key={f.k} className={`cr-dot label-sm flex items-center gap-3 text-pearl ${i ? "opacity-35" : ""}`}>
                  {i > 0 && <span className="h-px w-8 bg-current" />}
                  {f.k}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
