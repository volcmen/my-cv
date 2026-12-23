import { Badge } from '@/components/ui/badge';
import { SectionHeading } from '@/components/SectionHeading';
import { TECHNICAL_SKILLS } from '@/config/skills';

export function Skills() {
  return (
    <section>
      <SectionHeading title="Skills & Expertise" />

      <div className="grid gap-3 sm:grid-cols-2">
        {TECHNICAL_SKILLS.map(category => (
          <div
            key={category.label}
            className="break-inside-avoid rounded-md border border-border bg-background p-4 sm:last:odd:col-span-2"
          >
            <h3 className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted-foreground">
              {category.label}
            </h3>

            <div className="flex flex-wrap gap-1.5">
              {category.skills.map(skill => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className="cursor-default shrink whitespace-normal rounded-md border-border bg-card px-2.5 py-0.5 text-[13px] font-medium text-foreground transition-all duration-200 hover:-translate-y-px hover:bg-secondary hover:shadow-sm"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
