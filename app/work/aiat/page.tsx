import type { Metadata } from "next";
import { jobs, profile } from "@/data/profile";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { CaseSection, CaseStudy } from "@/components/CaseStudy";
import { KeyFigures } from "@/components/KeyFigures";
import { Pipeline } from "@/components/Pipeline";
import { BulletList, Pair } from "@/components/ui";
import { caseNav } from "@/lib/cases";

const PATH = "/work/aiat";
const aiat = jobs.find((j) => j.caseStudy === PATH)!;

const title = "Provincial Data Pipeline";
const description =
  "Case study: the data pipeline behind a government agency's provincial dashboard, matching about 31,700 scraped records into 21,000 distinct entities across all 77 provinces.";

export const metadata: Metadata = {
  title: `${title} · ${profile.name}`,
  description,
  openGraph: { title: `${title} · ${profile.name}`, description, url: PATH, type: "article" },
};

const sections = [
  { id: "figures", label: "Key Figures" },
  { id: "work", label: "What I Built" },
];

// The current job. The client is never named ("a government agency"), and no KPI count is given: both are
// rules in facts.md. Every figure below is from the F2 DuckDB snapshot recorded there.
export default function Aiat() {
  return (
    <>
      <Nav homeHref="/" links={caseNav(PATH)} />
      <CaseStudy
        path={PATH}
        context={
          <>
            {aiat.title} · {aiat.company} <span className="tabular whitespace-nowrap">· {aiat.date}</span>
          </>
        }
        title={title}
        lead={<p>{aiat.summary}</p>}
        tags={aiat.tags}
        sections={sections}
      >
        <CaseSection id="figures" title="Key Figures">
          <KeyFigures
            figures={[
              {
                value: "About 31,700 → 21,000",
                label: "Scraped records from 8 sources (fed by 10 scrapers), matched into distinct people, businesses, products and innovations",
              },
              { value: "15,019 → 5,515", label: "Person records matched into distinct people" },
              {
                value: "27,927",
                label: "Candidate pairs decided by matching rules, AI-assisted review and an LLM judge",
              },
              {
                value: "805",
                label: "Unclear pairs sent to the LLM judge, with names masked; only its high-confidence “different” answers were applied automatically",
              },
            ]}
          />
        </CaseSection>

        <CaseSection id="work" title="What I Built">
          <Pair>
            {aiat.pipeline && <Pipeline steps={aiat.pipeline.steps} label={aiat.pipeline.label} />}
            <div data-reveal>{aiat.bullets && <BulletList items={aiat.bullets} />}</div>
          </Pair>
        </CaseSection>
      </CaseStudy>
      <Footer />
    </>
  );
}
