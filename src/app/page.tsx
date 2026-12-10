import Image from "next/image";
import DepthHero from "@/components/DepthHero";
import Motion from "@/components/Motion";
import Ring3D from "@/components/Ring3D";
import Split from "@/components/Split";
import ImageDeck from "@/components/ImageDeck";
import FlipGrid from "@/components/FlipGrid";
import RoomCarousel from "@/components/RoomCarousel";
import Coverflow from "@/components/Coverflow";
import Jump from "@/components/Jump";
import Petals from "@/components/Petals";
import Shrine from "@/components/Shrine";
import Dials from "@/components/Dials";
import Lontar from "@/components/Lontar";
import HangingAwards from "@/components/HangingAwards";
import OilDrop from "@/components/OilDrop";
import { BOOK, PACKAGES, TREATMENTS, EMAIL, ADDRESS, PHONES, SOCIAL } from "@/lib/site";

const INCLUDED = [
  { k: "2", t: "personalised treatments every day" },
  { k: "3", t: "yoga sessions every day" },
  { k: "1:1", t: "assessment by an Ayurvedic doctor" },
  { k: "100%", t: "farm-to-table vegetarian & vegan food" },
];

const DECK = [
  { src: "/img/doctors.webp", alt: "Our Ayurvedic doctors" },
  { src: "/img/walking-path.webp", alt: "Guests on the garden path" },
  { src: "/img/shirodhara-drip.webp", alt: "Shirodhara" },
  { src: "/img/pool-circle.webp", alt: "Guests by the pool" },
  { src: "/img/doctor-chef.webp", alt: "Doctor and chef planning meals" },
  { src: "/img/yoga-trio.webp", alt: "Morning yoga" },
];

const PRESS = [76, 77, 78, 79, 82, 84, 85, 86, 88];

const MAPS = "https://www.google.com/maps/search/?api=1&query=Ayurvedagram+Bali+Tegallalang";
const SOCIAL_ICON: Record<string, string> = {
  Instagram: "M8 3.5h8A4.5 4.5 0 0 1 20.5 8v8a4.5 4.5 0 0 1-4.5 4.5H8A4.5 4.5 0 0 1 3.5 16V8A4.5 4.5 0 0 1 8 3.5Zm4 5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm4.8-1.6h.01",
  Facebook: "M14 8h2.5V4.5H14A3.5 3.5 0 0 0 10.5 8v2.5H8V14h2.5v6.5H14V14h2.5l.5-3.5h-3V8.5A.5.5 0 0 1 14 8Z",
  YouTube: "M3.5 8.2c.1-1.6 1.3-2.8 2.9-2.9C8.2 5.1 10 5 12 5s3.8.1 5.6.3c1.6.1 2.8 1.3 2.9 2.9.1 1.3.1 2.5.1 3.8s0 2.5-.1 3.8c-.1 1.6-1.3 2.8-2.9 2.9-1.8.2-3.6.3-5.6.3s-3.8-.1-5.6-.3c-1.6-.1-2.8-1.3-2.9-2.9-.1-1.3-.1-2.5-.1-3.8s0-2.5.1-3.8ZM10 9v6l5.2-3L10 9Z",
};

function Icon({ d }: { d: string }) {
  return (
    <span aria-hidden className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[var(--gold)]/60 bg-[var(--navy-deep)]/80 transition-colors group-hover:bg-[var(--gold)]/20">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="var(--gold)" strokeWidth="1.4" strokeLinejoin="round"><path d={d} /></svg>
    </span>
  );
}

export default function Home() {
  return (
    <>
      <Motion />
      <DepthHero />

      {/* About */}
      <section id="about" className="frame sec bg-[var(--ivory)]">
        <Petals count={8} />
        <div className="wrap relative h-full grid lg:grid-cols-[1fr_1fr] gap-[clamp(24px,4vw,64px)] items-stretch">
          <div className="flex flex-col justify-center">
            <Split text="You are born to live well" className="h2 text-[var(--navy)] max-w-[12ch]" />
            <p className="lead mt-4 max-w-md" data-reveal>Kerala Ayurveda meets Balinese calm in the rice fields of Tegallalang, Ubud.</p>
            <ul className="mt-6 border-t hair">
              {INCLUDED.map((i) => (
                <li key={i.t} data-reveal className="group grid grid-cols-[96px_1fr] items-baseline gap-4 border-b hair py-[clamp(6px,1.2vh,12px)] transition-colors duration-500 hover:bg-[var(--paper)]">
                  <span className="text-[clamp(30px,2.6vw,40px)] leading-none gold transition-transform duration-500 group-hover:translate-x-2">{i.k}</span>
                  <span className="text-[18px] text-[var(--ink)]">{i.t}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3" data-reveal>
              <a href={BOOK} target="_blank" rel="noopener" className="btn btn-navy">Book a consultation <span className="arr">→</span></a>
              <Jump to="treatments" className="btn btn-line-dark">Our treatments</Jump>
            </div>
          </div>
          <div className="relative h-[420px] lg:h-full pr-[70px] pt-[36px] pb-[22px]">
            <ImageDeck images={DECK} />
          </div>
        </div>
      </section>

      {/* Packages: 3D ring */}
      <section id="packages" className="frame sec bg-[var(--navy-deep)] text-[var(--ivory)] grain">
        <div className="wrap h-full flex flex-col">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Split text="Healing packages" className="h2" />
            <p className="text-[17px] text-[var(--ivory)]/70 max-w-xs" data-reveal>Drag the wheel. Every programme is built around you. Minimum two nights.</p>
          </div>
          <div className="flex-1 min-h-0 mt-2">
            <Ring3D items={PACKAGES.slice(0, 10)} />
          </div>
        </div>
      </section>

      {/* Treatments: flip cards */}
      <section id="treatments" className="frame sec bg-[var(--paper)]">
        <div className="wrap h-full flex flex-col gap-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Split text="Not a spa. A healing tradition." className="h2 text-[var(--navy)]" />
            <div className="flex items-end gap-5">
              <p className="text-[17px] text-[var(--ink-soft)] max-w-[22ch] pb-2" data-reveal>Warm oils, fresh herbs, Kerala-trained hands. Hover or tap a therapy.</p>
              <OilDrop />
            </div>
          </div>
          <div className="flex-1 min-h-0">
            <FlipGrid items={TREATMENTS} />
          </div>
        </div>
      </section>

      {/* Rooms: carousel */}
      <section id="rooms" className="frame sec bg-[var(--navy-deep)] text-[var(--ivory)] grain">
        <div className="wrap h-full">
          <RoomCarousel />
        </div>
      </section>

      {/* Village: coverflow */}
      <section className="frame sec bg-[var(--ivory)]">
        <div className="wrap h-full grid lg:grid-cols-[0.7fr_2fr] gap-[clamp(20px,3vw,48px)] items-center">
          <div>
            <Split text="A village built for healing" className="h2 text-[var(--navy)] max-w-[10ch]" />
            <p className="lead mt-4 max-w-xs" data-reveal>Yogashala, meditation circle, therapy centre, infinity pool and gardens, all in one place.</p>
          </div>
          <div className="h-[440px] lg:h-full">
            <Coverflow />
          </div>
        </div>
      </section>

      {/* Results: brass dials */}
      <section className="frame relative text-[var(--ivory)]">
        <div className="absolute inset-0 overflow-hidden"><Image src="/img/rice-terrace.webp" alt="" fill sizes="(min-width:1024px) 125vw, 450vw" className="object-cover" data-drift /></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(0,26,69,.72),rgba(0,20,52,.92))]" />
        <div className="wrap sec relative h-full grid lg:grid-cols-[0.9fr_2fr] gap-10 items-center">
          <div>
            <Split text="The numbers speak for themselves" className="h2 max-w-[11ch]" />
            <p className="lead !text-[var(--ivory)]/80 mt-4 max-w-sm" data-reveal>What our guests report after their stay.</p>
          </div>
          <Dials />
        </div>
      </section>

      {/* Unique: expanding panels */}
      <section className="frame sec bg-[var(--paper)]">
        <div className="wrap h-full">
          <Lontar />
        </div>
      </section>

      {/* Awards: framed on the wall */}
      <section className="sec bg-[var(--ivory)] grain">
        <div className="wrap flex flex-col gap-8">
          <div className="grid lg:grid-cols-[0.8fr_2fr] gap-10 items-center">
            <div>
              <Split text="Bali's most complete wellness centre" className="h2 text-[var(--navy)] max-w-[13ch]" />
              <p className="lead mt-4 max-w-sm" data-reveal>Global winner at the Reve Luxury Awards 2026, and honoured by the Senator of Bali. Touch a frame.</p>
            </div>
            <HangingAwards />
          </div>
          <div className="relative overflow-hidden border-y hair py-4" aria-label="As featured in">
            <div className="marquee flex w-max gap-6">
              {[...PRESS, ...PRESS].map((p, i) => (
                <div key={i} className="relative h-20 w-20 shrink-0 rounded-xl overflow-hidden grayscale hover:grayscale-0 transition duration-500">
                  <Image src={`/img/press-${p}.webp`} alt="Press feature" fill sizes="80px" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact: the Buddha shrine with incense (last section, fits with the footer) */}
      <section id="contact" className="relative text-[var(--ivory)] max-lg:min-h-[520px] bg-[var(--navy-deep)]">
        <Shrine />
        {/* left and right columns run the full height so their tops and bottoms line up */}
        <div className="wrap sec relative h-full grid lg:grid-rows-[minmax(0,1fr)] lg:grid-cols-[1fr_1.3fr_1fr] gap-[clamp(20px,3vw,48px)] max-lg:gap-10">
          <div className="flex flex-col justify-between gap-[clamp(16px,3svh,32px)]">
            <div>
              <h2 className="display !text-[clamp(40px,min(5.2vw,8.4svh),100px)]" aria-label="Take the first step to heal.">
                <Split as="span" text="Take the" className="block" />
                <Split as="span" text="first step" className="block" />
              </h2>
              <p className="display !text-[clamp(40px,min(5.2vw,8.4svh),100px)] gold" data-reveal aria-hidden>to heal.</p>
              <p className="lead !text-[var(--ivory)]/80 mt-[clamp(14px,2.4vh,28px)] max-w-[24ch] lg:[@media(max-height:760px)]:hidden" data-reveal>Write to us before you arrive. Our doctors shape your stay around you.</p>
            </div>
            <div className="border-t border-white/15 pt-[clamp(16px,2.6vh,28px)]" data-reveal>
              <div className="flex flex-wrap gap-3">
                <a href={BOOK} target="_blank" rel="noopener" className="btn btn-gold">Book now <span className="arr">→</span></a>
                <a href={`mailto:${EMAIL}`} className="btn btn-line">Email us</a>
              </div>
              <div className="mt-[clamp(10px,2svh,20px)] flex gap-3">
                {SOCIAL.map((x) => (
                  <a key={x.label} href={x.href} target="_blank" rel="noopener" aria-label={x.label} className="group">
                    <Icon d={SOCIAL_ICON[x.label]} />
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div aria-hidden className="hidden lg:block" />
          <ul className="flex flex-col border-t border-white/15 text-[clamp(17px,1.1vw,19px)]" data-reveal>
            <li className="lg:flex-1 flex items-center gap-4 border-b border-white/15 py-[clamp(8px,1.8svh,16px)]">
              <Icon d="M3 6.5h18v11H3zM3.5 7l8.5 6.5L20.5 7" />
              <a href={`mailto:${EMAIL}`} className="break-all hover:text-[var(--gold)] transition-colors">{EMAIL}</a>
            </li>
            <li className="lg:flex-1 flex items-center gap-4 border-b border-white/15 py-[clamp(8px,1.8svh,16px)]">
              <Icon d="M6.6 3.5h3l1.5 4-2 1.3a11 11 0 0 0 6.1 6.1l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z" />
              <span className="flex flex-col gap-1">
                {PHONES.map((p) => (
                  <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="hover:text-[var(--gold)] transition-colors">{p}</a>
                ))}
              </span>
            </li>
            <li className="lg:flex-1 flex items-center gap-4 border-b border-white/15 py-[clamp(8px,1.8svh,16px)]">
              <Icon d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
              <span className="text-[var(--ivory)]/85">{ADDRESS}</span>
            </li>
            <li className="lg:flex-1 flex items-center border-b border-white/15 py-[clamp(8px,1.8svh,16px)]">
              <a href={MAPS} target="_blank" rel="noopener" className="group flex items-center gap-4 hover:text-[var(--gold)] transition-colors">
                <Icon d="M4 12h15M13 6l6 6-6 6" />
                Get directions
              </a>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
