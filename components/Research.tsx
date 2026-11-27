import { publication } from "@/data/profile";
import { Section, TextLink } from "@/components/ui";

// The paper in brief: what it is, who wrote it, the author's part in one line, and its links. The human
// evaluation chart and the full contribution list are on the Thai speech page.
export default function Research() {
  return (
    <Section id="publication" title="Research">
      <div data-reveal>
        <h3 className="text-lead max-w-[48ch]">{publication.title}</h3>
        <p className="text-small text-muted mt-2">{publication.badge}</p>
        <p className="text-body max-w-[62ch] mt-4">
          {publication.authorsBefore} <span className="font-medium">{publication.me}</span>
          {publication.authorsAfter}
        </p>
        <p className="text-body text-muted max-w-[62ch] mt-4">
          My part: I built the blind listening-test app behind the paper's human evaluation, where JaiTTS won 283 of
          400 comparisons against ElevenLabs v3 and MiniMax, and co-created its long-duration test set.
        </p>
        <div className="flex flex-wrap gap-x-8 gap-y-3 mt-6">
          {publication.links.map((link) => (
            <TextLink key={link.href} href={link.href}>
              {link.label}
            </TextLink>
          ))}
          <a href="/work/thai-speech#paper" className="link press inline-block text-body">
            Results and my part in detail →
          </a>
        </div>
      </div>
    </Section>
  );
}
