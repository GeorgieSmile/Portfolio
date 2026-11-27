import type { Metadata } from "next";
import { jobs, profile, publication } from "@/data/profile";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { CaseSection, CaseStudy } from "@/components/CaseStudy";
import { VoiceSpecimens } from "@/components/VoiceSpecimens";
import { BenchmarkBars, ResultBars, VoteBars } from "@/components/charts";
import { Pipeline } from "@/components/Pipeline";
import { BulletList, Pair } from "@/components/ui";
import { caseNav } from "@/lib/cases";

const PATH = "/work/thai-speech";
const jasmine = jobs.find((j) => j.id === "jasmine")!;

const title = "Thai Text-To-Speech";
const description =
  "Case study: a 550-hour Thai training set built from raw YouTube audio, a fine-tuned MOSS-TTS model (CER 44.01% to 2.775%, on par with OmniVoice), a voice-cloning demo, and the JaiTTS paper.";

export const metadata: Metadata = {
  title: `${title} · ${profile.name}`,
  description,
  openGraph: { title: `${title} · ${profile.name}`, description, url: PATH, type: "article" },
};

const sections = [
  { id: "listen", label: "Listen" },
  { id: "results", label: "Results" },
  { id: "work", label: "What I Built" },
  { id: "paper", label: "The JaiTTS Paper" },
];

// The speech work in one place: the internship at Jasmine, the voice it produced, and the paper written
// with the same team. It opens with the sound, because hearing the model is the quickest proof.
export default function ThaiSpeech() {
  return (
    <>
      <Nav homeHref="/" links={caseNav(PATH)} />
      <CaseStudy
        path={PATH}
        context={
          <>
            {jasmine.title} · {jasmine.company} <span className="tabular whitespace-nowrap">· {jasmine.date}</span>
          </>
        }
        title={title}
        lead={
          // From the internship report (facts.md): ~1,000 h raw, ~400 h kept + 150 h company data = 550 h;
          // MOSS-TTS was fine-tuned with a teammate's help; 2.775% is the best checkpoint, on par with OmniVoice
          <p>
            I built the pipeline that turned about 1,000 hours of raw YouTube audio into about 400 hours of clean
            Thai speech, the core of a 550-hour training set, then fine-tuned MOSS-TTS on it with a teammate. Its
            character error rate fell from 44.01% to 2.775%, on par with OmniVoice, a state-of-the-art
            multilingual model.
          </p>
        }
        links={[
          { label: "JaiTTS Paper (arXiv)", href: publication.links[0].href },
          { label: "JaiTTS on GitHub", href: publication.links[1].href },
        ]}
        tags={jasmine.tags}
        sections={sections}
      >
        <CaseSection
          id="listen"
          title="Listen"
          // The demo clips come from the fine-tuned MOSS-TTS Local 1.7B, best checkpoint (facts.md)
          intro="The reference voice first, then two clips my fine-tuned MOSS-TTS Local 1.7B (best checkpoint) generated in that same voice."
        >
          <VoiceSpecimens />
        </CaseSection>

        <CaseSection id="results" title="Results">
          {jasmine.keyResults && <ResultBars results={jasmine.keyResults} note={jasmine.keyResultsNote} />}
          {jasmine.benchmark && <BenchmarkBars {...jasmine.benchmark} />}
        </CaseSection>

        <CaseSection id="work" title="What I Built">
          <Pair>
            {jasmine.pipeline && <Pipeline steps={jasmine.pipeline.steps} label={jasmine.pipeline.label} />}
            <div data-reveal className="flex flex-col gap-8">
              {jasmine.bulletGroups?.map((group) => (
                <div key={group.label}>
                  <h3 className="text-body font-medium mb-3">{group.label}</h3>
                  <BulletList items={group.bullets} />
                </div>
              ))}
            </div>
          </Pair>
        </CaseSection>

        <CaseSection
          id="paper"
          title="The JaiTTS Paper"
          intro="JaiTTS is the paper's Thai voice-cloning model, written with the same team. I am a co-author: I built the blind listening-test app behind its human evaluation and co-created its long-duration test set."
        >
          <div data-reveal>
            <h3 className="text-lead max-w-[48ch]">{publication.title}</h3>
            <p className="text-small text-muted mt-2">{publication.badge}</p>
            <p className="text-body max-w-[62ch] mt-4">
              {publication.authorsBefore} <span className="font-medium">{publication.me}</span>
              {publication.authorsAfter}
            </p>
          </div>
          <Pair>
            <VoteBars {...publication.humanEval} />
            <div data-reveal>
              <h3 className="text-body font-medium mb-3">My Part</h3>
              <BulletList items={publication.contributions} />
            </div>
          </Pair>
        </CaseSection>
      </CaseStudy>
      <Footer />
    </>
  );
}
