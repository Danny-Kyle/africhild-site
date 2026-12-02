import { PageHead, Sec/*, Draft*/ } from "@/components/ui";
import { SITE } from "@/lib/content";
export const metadata = { title: "Safeguarding" };
export default function P() {
  return (
    <>
      <PageHead title="Safeguarding" />
      <Sec>
        {/* <Draft>
          replace this with The Africhild Initiative’s real, approved child-protection policy
          and a named reporting contact before launch. The Sexual Purity pillar
          involves children, so this is a launch requirement.
        </Draft> */}
        <p className="max-w-3xl">
          The Africhild Initiative works with children only inside partner schools, with the
          school’s knowledge and with parents informed in advance. Concerns
          about a child’s safety can be raised with the school’s designated
          safeguarding lead or with The Africhild Initiative at{" "}
          <em>WhatsApp number: +{SITE.whatsapp}</em>.
        </p>
      </Sec>
    </>
  );
}
