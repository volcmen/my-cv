import { Card, CardContent } from '@/components/ui/card';
import snarkdown from 'snarkdown';

import { CAREER_START_YEAR } from '@/config/career';
import { SUMMARY } from '@/config/summary';

export function Summary() {
  const yearsOfExperience = new Date().getFullYear() - CAREER_START_YEAR;

  // Replace placeholders
  const processedText = SUMMARY.text.replace('{{YEARS}}', yearsOfExperience.toString());

  // Parse markdown
  const htmlContent = snarkdown(processedText);

  return (
    <Card className="break-inside-avoid rounded-none rounded-r-md border-0 border-l-4 border-primary bg-accent py-4 shadow-none">
      <CardContent className="px-5">
        {/* eslint-disable-next-line react/no-danger -- preact-markup strips whitespace around <strong> tags */}
        <p className="text-[15px] leading-relaxed text-secondary-foreground" dangerouslySetInnerHTML={{ __html: htmlContent }} />
      </CardContent>
    </Card>
  );
}
