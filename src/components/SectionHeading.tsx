import { Separator } from '@/components/ui/separator';

export function SectionHeading({ title }: { title: string }) {
  return (
    <div className="mb-5 break-inside-avoid break-after-avoid">
      <h2 className="mb-2 text-xl font-bold uppercase tracking-wider text-primary sm:text-2xl">
        {title}
      </h2>
      <Separator className="bg-border" />
    </div>
  );
}
