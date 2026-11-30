import { PageHead, Sec } from "@/components/ui";
import { STEPS } from "@/lib/content";
import ContactLinks from "@/components/ContactLinks";
export const metadata = { title: "For Schools" };
const FAQ = [
  [
    "Will this disrupt our timetable?",
    "Age-banding and scheduling are agreed in advance to keep disruption to academic timetables minimal.",
  ],
  [
    "What do we need to provide?",
    "The Africhild Initiative handles session planning, facilitation and materials, including workbook production and distribution.",
  ],
  [
    "How are parents involved?",
    "The school informs parents, and The Africhild Initiative provides a template letter. A parent information session or written brief is also available.",
  ],
  [
    "How is feedback gathered?",
    "Surveys are shared with the school for feedback and areas of improvement. Individual insights are handled under full confidentiality protocols.",
  ],
];
export default function P() {
  return (
    <>
      <PageHead
        title="For Schools"
        lead="Complement your academic programme without adding to your teachers’ workload."
      />
      <Sec>
        <h2 className="text-2xl font-bold">Benefits</h2>
        <ul className="mt-3 list-disc pl-5 max-w-3xl">
          <li>
            Strengthens your pastoral care and shows commitment to holistic
            child development.
          </li>
          {/* <li>
            Gives teachers briefings to recognise and respond to warning signs.
          </li> */}
          <li>
            Gives pupils a structured, safe space to explore identity, values
            and the future.
          </li>
          <li>
            Gives parents a workbook to review at home and open conversations.
          </li>
        </ul>
      </Sec>
      <Sec tint>
        <h2 className="text-2xl font-bold">How it works</h2>
        <ol className="mt-4 grid gap-4 md:grid-cols-2">
          {STEPS.map(([t, d], i) => (
            <li key={t}>
              <strong>
                {i + 1}. {t}.
              </strong>{" "}
              {d}
            </li>
          ))}
        </ol>
      </Sec>
      <Sec>
        <h2 className="text-2xl font-bold">Teacher support</h2>
        <p className="mt-2 max-w-3xl">
          Through partner organisations, enrolled schools can access guidance
          and counselling professionals, therapy and mental health professionals
          for cases needing sustained support, and teacher briefings. A
          designated The Africhild Initiative liaison works with your
          counselling team, and referrals are coordinated with school leadership
          informed.
        </p>
      </Sec>
      <Sec tint>
        <h2 className="text-2xl font-bold">Frequently asked questions</h2>
        {FAQ.map(([q, a]) => (
          <details key={q} className="mt-3 border-b border-forest/20 pb-3">
            <summary className="cursor-pointer font-bold">{q}</summary>
            <p className="mt-2">{a}</p>
          </details>
        ))}
      </Sec>
      <Sec>
        <h2 id="contact" className="text-2xl font-bold">
          Talk to us about a partnership
        </h2>
        <p className="mt-2 max-w-3xl">
          Start with a 30-minute conversation. Email or message us and we will
          take it from there.
        </p>
        <div className="mt-4">
          <ContactLinks school />
        </div>
      </Sec>
    </>
  );
}
