import React from 'react';
import { Star } from 'lucide-react';
import AppImage from '@/components/ui/AppImage';

const testimonials = [
{
  id: 'test-1',
  name: 'Priya Raghunathan',
  role: 'Product designer, Austin',
  trip: '7 nights in Kyoto',
  quote:
  'The estimate said $3,940 and we landed at $4,060. That is the closest any planner has ever been, and the hotel shortlist saved me an entire weekend of tab-hopping.',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1520f8f3a-1778916828112.png",
  alt: 'Smiling woman with dark hair wearing a green jacket outdoors'
},
{
  id: 'test-2',
  name: 'Marcus Oyelaran',
  role: 'Nurse practitioner, Chicago',
  trip: '5 nights in Lisbon',
  quote:
  'I told it I hate rushed days. It capped each day at four activities and left the afternoons loose. First vacation in years where I was not exhausted by Thursday.',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1ea62a686-1773063279514.png",
  alt: 'Man with a short beard smiling in a casual blue shirt'
},
{
  id: 'test-3',
  name: 'Elena Marchetti',
  role: 'Teacher, Toronto',
  trip: '6 nights in Banff with family',
  quote:
  'Budgeting for four people used to mean a spreadsheet war. The over-budget warning on day three made us swap the helicopter tour for a lake canoe and nobody regretted it.',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_146ba4eab-1784096320979.png",
  alt: 'Woman with wavy brown hair smiling in a bright outdoor portrait'
}];


export default function TestimonialsSection() {
  return (
    <section className="bg-secondary/60">
      <div className="mx-auto max-w-screen-2xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20 2xl:px-16">
        <p className="text-xs font-bold uppercase tracking-wider text-primary">Traveler notes</p>
        <h2 className="mt-2 max-w-2xl text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Plans that survived contact with real trips
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials?.map((t) =>
          <figure key={t?.id} className="flex flex-col rounded-2xl border border-border bg-card p-6">
              <div className="flex gap-0.5" aria-label="5 out of 5 stars">
                {[1, 2, 3, 4, 5]?.map((n) =>
              <Star key={`${t?.id}-star-${n}`} className="h-4 w-4 fill-accent text-accent" />
              )}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground">“{t?.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                <div className="relative h-11 w-11 overflow-hidden rounded-full bg-muted">
                  <AppImage src={t?.avatar} alt={t?.alt} fill sizes="44px" className="object-cover" />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">{t?.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {t?.role} · {t?.trip}
                  </p>
                </div>
              </figcaption>
            </figure>
          )}
        </div>
      </div>
    </section>);

}