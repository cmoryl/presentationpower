import { SJB_ON_FIELD_SCREEN_SPECS, SJB_ON_FIELD_SCREEN_OPEN_ITEMS } from '@/lib/sjb-on-field-screens';
import { SjbNotForRelease } from './SjbNotForRelease';

export interface OnFieldScreenBriefProps { className?: string }

export function OnFieldScreenBrief({ className }: OnFieldScreenBriefProps) {
  return <section id="on-field-screens" aria-labelledby="on-field-screens-heading" className={className}>
    <SjbNotForRelease />
    <h3 id="on-field-screens-heading" className="mt-4 text-xl font-semibold">On-field screens</h3>
    <ul className="mt-3 space-y-2 text-sm">{SJB_ON_FIELD_SCREEN_SPECS.map(spec => <li key={spec}>{spec}</li>)}</ul>
    <p className="mt-4 text-sm font-medium">Artwork and live files · To be created</p>
    <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-muted-foreground">{SJB_ON_FIELD_SCREEN_OPEN_ITEMS.map(item => <li key={item}>{item}</li>)}</ul>
  </section>;
}