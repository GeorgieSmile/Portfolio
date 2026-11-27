import type { Metadata } from "next";
import { profile, projects } from "@/data/profile";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { CaseSection, CaseStudy } from "@/components/CaseStudy";
import { ScoreBars } from "@/components/charts";
import { Pipeline } from "@/components/Pipeline";
import { Screenshots } from "@/components/Screenshots";
import { BulletList, Pair } from "@/components/ui";
import { caseNav } from "@/lib/cases";

const PATH = "/work/tam-sang";
const tamSang = projects.find((p) => p.id === "tam-sang")!;

const title = "Tam Sang: LLM Ordering Agent on LINE";
const description =
  "Case study: a LINE chatbot that takes Thai food orders, sends a PromptPay QR and checks payment slips. Measured offline (there is no real shop): 98.3% of 80 test chats right over 3 runs.";

export const metadata: Metadata = {
  title: `Tam Sang · ${profile.name}`,
  description,
  openGraph: { title: `Tam Sang · ${profile.name}`, description, url: PATH, type: "article" },
};

const sections = [
  { id: "results", label: "Results" },
  { id: "see-it", label: "See It Work" },
  { id: "work", label: "What I Built" },
];

// The order agent: how well it does in the offline test first (the screenshots are tall), then the chat
// and the kitchen board, then how it is built. "Offline test" stays next to every number: there is no real shop.
export default function TamSang() {
  return (
    <>
      <Nav homeHref="/" links={caseNav(PATH)} />
      <CaseStudy
        path={PATH}
        context={
          <>
            {tamSang.role} <span className="tabular whitespace-nowrap">· {tamSang.date}</span>
          </>
        }
        title={title}
        lead={
          // Offline eval (facts.md): Claude Haiku 5.5, 236 of 240 = 98.3%, median reply 2.95 s,
          // $0.00058 (about 0.02 THB) per test order. No real shop and no real customers.
          <p>
            A LINE chatbot that takes Thai food orders in everyday chat, sends the PromptPay QR and checks the payment
            slip. There is no real shop, so I measured it offline: Claude Haiku 5.5 got 98.3% of 80 test chats right
            over 3 runs, with a 2.95 s median reply and about ฿0.02 of LLM cost per test order.
          </p>
        }
        links={tamSang.link ? [{ label: "Code on GitHub", href: tamSang.link.href }] : undefined}
        tags={tamSang.tags}
        sections={sections}
      >
        <CaseSection id="results" title="Results">
          {tamSang.results && <ScoreBars stats={tamSang.results} note={tamSang.resultsNote} title="" />}
        </CaseSection>

        <CaseSection
          id="see-it"
          title="See It Work"
          intro="The same order on both sides: the customer's LINE chat, and the kitchen board in the demo app."
        >
          {tamSang.screenshots && (
            <Screenshots shots={tamSang.screenshots} sideBySide={tamSang.screenshotsSideBySide} />
          )}
        </CaseSection>

        <CaseSection id="work" title="What I Built">
          <Pair>
            {tamSang.pipeline && <Pipeline steps={tamSang.pipeline} label="How it works" />}
            <div data-reveal>
              <BulletList items={tamSang.bullets} />
            </div>
          </Pair>
        </CaseSection>
      </CaseStudy>
      <Footer />
    </>
  );
}
