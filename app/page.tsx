import { Btn, Sec, Wrap } from "@/components/ui";
import Link from "next/link";
import HeroVideo from "@/components/HeroVideo";
import InlineVideo from "@/components/InlineVideo";
import VideoPlayer from "@/components/VideoPlayer";
import Carousel from "@/components/Carousel";
import { MEDIA, GALLERY } from "@/lib/media";
import { PILLARS, STEPS } from "@/lib/content";

export default function Home() {
  const featured = MEDIA.updateVideo;

  return (
    <>
      <section className="relative overflow-hidden bg-forest text-chalk py-20 md:py-28">
        <HeroVideo poster={MEDIA.heroPoster} />
        <Wrap className="relative z-10">
          <h1 className="rise font-display text-5xl md:text-7xl font-extrabold leading-[1.05] text-chalk">
            Equipping Children.
            <br />
            Empowering Schools.
            <br />
            <span className="text-sun">Shaping Futures.</span>
          </h1>
          <p className="rise mt-6 max-w-2xl text-xl">
            School-based programmes that help children build self-awareness,
            explore future careers, develop entrepreneurial thinking, and grow
            in character.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Btn href="/for-schools/">Partner With Us</Btn>
            <Btn href="/programmes/" variant="onDark">
              Explore Our Programmes
            </Btn>
          </div>
        </Wrap>
      </section>

      <Sec>
        <h2 className="text-3xl font-bold">Four programme pillars</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {PILLARS.map((p) => (
            <article key={p.t} className="border-l-4 border-sun pl-4">
              <h3 className="text-xl font-bold">{p.t}</h3>
              <p className="mt-2">{p.d}</p>
            </article>
          ))}
        </div>

        {GALLERY.length > 0 && (
          <div className="mt-12 border-t border-forest/15 pt-10">
            <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div>
                <h3 className="text-2xl font-bold">Inside our school sessions</h3>
                <p className="mt-1 max-w-2xl text-base text-ink/80">
                  Interactive workshops, strengths discovery, and group activities brought directly into the classroom.
                </p>
              </div>
              <Link className="text-base font-semibold text-forest underline underline-offset-4 hover:text-ink" href="/programmes/">
                Explore all four pillars
              </Link>
            </div>
            <Carousel images={GALLERY} label="Programme photos" />
          </div>
        )}
      </Sec>

      <Sec tint>
        <div className="grid gap-8 md:grid-cols-12 items-center">
          <div className="md:col-span-6">
            <h2 className="text-3xl font-bold">Why The Africhild Initiative exists</h2>
            <p className="mt-4">
              Schools carry enormous responsibility, yet the formal curriculum
              rarely makes room for career awareness, an entrepreneurial mindset,
              and values and identity. The Africhild Initiative brings these into the school,
              alongside the academic programme and not in competition with it.
            </p>
            <p className="mt-4">
              <Link className="font-semibold text-forest underline underline-offset-4 hover:text-ink" href="/for-schools/">
                See how we work with schools
              </Link>
            </p>
          </div>
          <div className="md:col-span-6">
            <InlineVideo label="AfriChild students participating in school workshops" />
          </div>
        </div>
      </Sec>

      <Sec>
        <h2 className="text-3xl font-bold">How a school partnership works</h2>
        <ol className="mt-6 grid gap-5 md:grid-cols-4">
          {STEPS.map(([t, d], i) => (
            <li key={t}>
              <span className="font-display text-sun bg-forest rounded-full inline-grid place-items-center w-9 h-9">
                {i + 1}
              </span>
              <h3 className="mt-2 font-bold">{t}</h3>
              <p className="text-base">{d}</p>
            </li>
          ))}
        </ol>
      </Sec>

      <Sec tint>
        <div className="grid gap-8 md:grid-cols-12 items-center">
          {featured.src && (
            <div className="md:col-span-7">
              <VideoPlayer
                src={featured.src}
                poster={featured.poster}
                title={featured.title || "The AfriChild Initiative programme in action"}
                captions={featured.captions}
              />
            </div>
          )}
          <div className={featured.src ? "md:col-span-5" : "md:col-span-12"}>
            <h2 className="text-3xl font-bold">From our founder</h2>
            <p className="mt-4">
              Jane Ochuma, PHRi, is a human resource professional with a background
              in human capital development and workforce readiness, and a mother of
              two young children. She founded The Africhild Initiative to bridge the gap between
              what children are taught and what they need to thrive in life.
            </p>
            <p className="mt-4">
              <Link className="font-semibold text-forest underline underline-offset-4 hover:text-ink" href="/about/">
                Read more about us
              </Link>
            </p>
          </div>
        </div>
      </Sec>

      <section className="bg-sun py-14">
        <Wrap>
          <h2 className="text-3xl font-bold text-ink">
            Become a founding partner school
          </h2>
          <p className="mt-3 max-w-2xl">
            Start with a 30-minute conversation. No commitment.
          </p>
          <div className="mt-5">
            <Link
              href="/for-schools/#contact"
              className="inline-block rounded-full bg-forest px-6 py-3 font-display font-semibold text-chalk"
            >
              Contact us about a partnership
            </Link>
          </div>
        </Wrap>
      </section>
    </>
  );
}
