import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index: string;
  tag: string;
  title: string;
  accent?: string;
  lead?: string;
  className?: string;
}

export function SectionHeading({ index, tag, title, accent, lead, className }: SectionHeadingProps) {
  return (
    <div className={cn("section-head", className)}>
      <Reveal as="p" className="section-tag">
        {index} — {tag}
      </Reveal>
      <Reveal as="h2" mask delay={1} className="title-section section-head-title">
        {title}
        {accent ? (
          <>
            {" "}
            <span className="serif-accent">{accent}</span>
          </>
        ) : null}
      </Reveal>
      {lead ? (
        <Reveal as="p" delay={2} className="lead section-head-lead">
          {lead}
        </Reveal>
      ) : null}
    </div>
  );
}
