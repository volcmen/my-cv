import { Badge } from '@/components/ui/badge';
import { SectionHeading } from '@/components/SectionHeading';
import { EDUCATION_DATA } from '@/config/education';

export function Education() {
  return (
    <section className="break-inside-avoid">
      <SectionHeading title="Education" />

      <div className="space-y-6">
        {EDUCATION_DATA.map(item => (
          <div
            key={item.institution}
            className="break-inside-avoid"
          >
            <div className="mb-2 flex flex-col items-start gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <div>
                <h3 className="text-lg font-bold leading-tight tracking-tight text-foreground sm:text-xl">
                  {item.institution}
                  ,
                  {' '}
                  {item.location}
                </h3>

                <div className="mt-1 text-base font-semibold leading-snug text-primary">
                  {item.program}
                </div>
              </div>
              <Badge
                variant="outline"
                className="shrink-0 rounded-lg border-primary/20 bg-accent px-3 py-1 text-xs font-semibold text-primary"
              >
                {item.period}
              </Badge>
            </div>

            {item.description && (
              <p className="text-[15px] leading-relaxed text-secondary-foreground">
                {item.description}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
