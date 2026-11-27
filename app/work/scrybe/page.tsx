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

const PATH = "/work/scrybe";
const scrybe = projects.find((p) => p.caseStudy === PATH)!;

const title = "Scrybe: RAG Academic Chatbot";
const description =
  "Case study: a RAG chatbot that answers SIIT students' questions from university web pages and staff FAQs across 7 support domains; a senior project in a team of 4.";

export const metadata: Metadata = {
  title: `Scrybe · ${profile.name}`,
  description,
  openGraph: { title: `Scrybe · ${profile.name}`, description, url: PATH, type: "article" },
};

const sections = [
  { id: "results", label: "Results" },
  { id: "see-it", label: "See It Work" },
  { id: "work", label: "What I Built" },
];

// A team project, so the lead says which part was Nithid's. The results come before the screenshots:
// the screenshots show someone else's interface, and its large type would otherwise lead the page.
export default function Scrybe() {
  return (
    <>
      <Nav homeHref="/" links={caseNav(PATH)} />
      <CaseStudy
        path={PATH}
        context={
          <>
            {scrybe.role} <span className="tabular whitespace-nowrap">· {scrybe.date}</span>
          </>
        }
        title={title}
        lead={
          // Nithid's part, from the bullets: owned the knowledge-base ingestion; designed and tested the RAG workflow
          <p>
            {scrybe.summary} I led data and AI in a team of 4: I owned the knowledge-base ingestion and designed the
            retrieval workflow.
          </p>
        }
        linkNote={scrybe.linkNote}
        tags={scrybe.tags}
        sections={sections}
      >
        <CaseSection id="results" title="Results">
          {scrybe.results && <ScoreBars stats={scrybe.results} note={scrybe.resultsNote} title="" />}
        </CaseSection>

        <CaseSection id="see-it" title="See It Work">
          {scrybe.screenshots && <Screenshots shots={scrybe.screenshots} sideBySide={scrybe.screenshotsSideBySide} />}
        </CaseSection>

        <CaseSection id="work" title="What I Built">
          <Pair>
            {scrybe.pipeline && <Pipeline steps={scrybe.pipeline} label="How it works" />}
            <div data-reveal>
              <BulletList items={scrybe.bullets} />
            </div>
          </Pair>
        </CaseSection>
      </CaseStudy>
      <Footer />
    </>
  );
}
