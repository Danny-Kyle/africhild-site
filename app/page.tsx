import { Btn, Sec, Wrap } from "@/components/ui";
import Link from "next/link";
import HeroVideo from "@/components/HeroVideo";
import { MEDIA } from "@/lib/media";
import { PILLARS, STEPS, UPDATES } from "@/lib/content";
export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-forest text-chalk py-20">
        {MEDIA.heroVideo && (
          <HeroVideo src={MEDIA.heroVideo} poster={MEDIA.heroPoster} />
        )}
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
      </Sec>
      <Sec tint>
        <h2 className="text-3xl font-bold">Why The Africhild Initiative exists</h2>
        <p className="mt-4 max-w-3xl">
          Schools carry enormous responsibility, yet the formal curriculum
          rarely makes room for career awareness, an entrepreneurial mindset,
          and values and identity. The Africhild Initiative brings these into the school,
          alongside the academic programme and not in competition with it.
        </p>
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
        <h2 className="text-3xl font-bold">From our founder</h2>
        <p className="mt-4 max-w-3xl">
          Jane Ochuma, PHRi, is a human resource professional with a background
          in human capital development and workforce readiness, and a mother of
          two young children. She founded The Africhild Initiative to bridge the gap between
          what children are taught and what they need to thrive in life.
        </p>
        <p className="mt-3">
          <Link className="underline" href="/about/">
            Read more about us
          </Link>
        </p>
      </Sec>
      <Sec>
        <h2 className="text-3xl font-bold">Programme updates</h2>
        {UPDATES.length ? (
          <p>
            <Link className="underline" href="/updates/">
              See the latest updates
            </Link>
          </p>
        ) : (
          <p className="mt-3 max-w-3xl">
            The Africhild Initiative is launching its first school programme. We are inviting
            founding partner schools to shape it with us.
          </p>
        )}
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
