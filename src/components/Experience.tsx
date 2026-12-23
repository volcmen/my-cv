import { Badge } from '@/components/ui/badge';
import { SectionHeading } from '@/components/SectionHeading';
import { experience, type ExperienceItem } from '@/config/experience';

type JobProps = ExperienceItem;

function Job({ company, location, title, duration, tagline, achievements }: JobProps) {
  return (
    <li className="group relative break-inside-avoid pb-8 pl-6 last:pb-0">
      {/* Timeline: the connector runs from this dot to the next one, so the last job has none */}
      <span className="absolute -bottom-3 left-[4.5px] top-3 w-px bg-border group-last:hidden" aria-hidden />
      <span className="absolute left-0 top-[7px] h-2.5 w-2.5 rounded-full bg-primary sm:top-2" aria-hidden />
      <div className="mb-3 flex flex-col items-start gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <div>
          <h3 className="text-lg font-bold leading-tight tracking-tight text-foreground sm:text-xl">
            {company}
            <span className="ml-2 text-sm font-medium text-muted-foreground">
              {location}
            </span>
          </h3>
          <div className="mt-1 text-base font-semibold leading-snug text-primary">{title}</div>
          {tagline && (
            <div className="mt-1 text-sm italic text-muted-foreground">{tagline}</div>
          )}
        </div>
        <Badge variant="outline" className="shrink-0 rounded-lg border-primary/20 bg-accent px-3 py-1 text-xs font-semibold text-primary">
          {duration}
        </Badge>
      </div>

      <div>
        <ul className="list-none pl-0">
          {achievements.map((achievement, index) => (
            <li key={index} className="relative mb-2 pl-4 text-[15px] last:mb-0 leading-relaxed text-secondary-foreground">
              <span className="absolute left-0 top-1 leading-none text-muted-foreground">•</span>
              <strong className="font-semibold text-foreground">
                {achievement.title}
              </strong>
              {' '}
              {/* eslint-disable-next-line react/no-danger -- allow for experience description */}
              <span dangerouslySetInnerHTML={{ __html: achievement.description }} />
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export function Experience() {
  return (
    <section>
      <SectionHeading title="Professional Experience" />

      <ol>
        {experience.map((item, index) => (
          <Job key={index} {...item} />
        ))}
      </ol>
    </section>
  );
}
