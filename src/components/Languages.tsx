import { SectionHeading } from '@/components/SectionHeading';
import { LANGUAGES_DATA } from '@/config/languages';

export function Languages() {
  return (
    <section className="break-inside-avoid">
      <SectionHeading title="Languages" />

      <ul className="flex flex-wrap items-baseline gap-x-8 gap-y-2">
        {LANGUAGES_DATA.map(lang => (
          <li key={lang.name} className="flex items-baseline gap-2">
            <span className="text-base font-semibold tracking-tight text-foreground">
              {lang.name}
            </span>
            <span className="text-sm text-muted-foreground">
              {lang.level}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
