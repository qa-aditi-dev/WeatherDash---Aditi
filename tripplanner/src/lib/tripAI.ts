import { getChatCompletion } from '@/lib/ai/chatCompletion';
import type { Activity, Hotel, ItineraryDay } from '@/lib/tripData';

export type ItineraryInput = {
  destination: string;
  startDate: string;
  endDate: string;
  budget: number;
  travelers: number;
  pace: string;
  style: string;
  interests: string[];
  departureCity: string;
  includeFlights: boolean;
  dietary: string;
  notes: string;
};

export type GeneratedPlan = {
  nights: number;
  days: ItineraryDay[];
  hotels: Hotel[];
  flightCostPerPerson: number;
};

const CATEGORIES: Activity['category'][] = ['Food', 'Culture', 'Outdoors', 'Transit', 'Leisure'];

const MAX_RETRIES = 3;

function isRateLimitError(err: unknown): boolean {
  const message = err instanceof Error ? err.message : String(err);
  return message.includes('429');
}

async function requestWithRetry(
  run: () => Promise<any>
): Promise<any> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      return await run();
    } catch (err) {
      lastError = err;
      if (!isRateLimitError(err) || attempt === MAX_RETRIES) break;
      const delay = 2000 * Math.pow(2, attempt);
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
  if (isRateLimitError(lastError)) {
    throw new Error(
      'The AI service is busy or its usage limit was reached. Please wait a minute and try again.'
    );
  }
  throw lastError instanceof Error ? lastError : new Error('Could not generate your itinerary. Please try again.');
}

const HOTEL_IMAGES: {image: string;alt: string;}[] = [
{
  image: "https://images.unsplash.com/photo-1683229285179-428ffbb1906f",
  alt: 'Hotel room with a large bed, white linens and warm lighting'
},
{
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_135989ca4-1771897944922.png",
  alt: 'Elegant hotel exterior at dusk with illuminated windows'
},
{
  image: "https://images.unsplash.com/photo-1722707721424-27a9bd361e08",
  alt: 'Bright modern hotel lobby with comfortable seating'
}];


export function getTripLength(startDate: string, endDate: string) {
  const start = new Date(`${startDate}T00:00:00Z`);
  const end = new Date(`${endDate}T00:00:00Z`);
  const diff = Math.round((end.getTime() - start.getTime()) / 86400000);
  const nights = Math.min(14, Math.max(1, Number.isFinite(diff) ? diff : 1));
  return { nights, days: nights + 1 };
}

function formatDayLabel(startDate: string, offset: number) {
  const d = new Date(`${startDate}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + offset);
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' });
}

const itinerarySchema = {
  type: 'object',
  properties: {
    days: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          theme: { type: 'string' },
          activities: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                time: { type: 'string' },
                title: { type: 'string' },
                category: { type: 'string', enum: CATEGORIES },
                duration: { type: 'string' },
                cost: { type: 'number' },
                note: { type: 'string' }
              },
              required: ['time', 'title', 'category', 'duration', 'cost', 'note'],
              additionalProperties: false
            }
          }
        },
        required: ['theme', 'activities'],
        additionalProperties: false
      }
    },
    hotels: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          area: { type: 'string' },
          rating: { type: 'number' },
          reviews: { type: 'number' },
          nightly: { type: 'number' },
          perks: { type: 'array', items: { type: 'string' } },
          tag: { type: 'string' }
        },
        required: ['name', 'area', 'rating', 'reviews', 'nightly', 'perks', 'tag'],
        additionalProperties: false
      }
    },
    flightCostPerPerson: { type: 'number' }
  },
  required: ['days', 'hotels', 'flightCostPerPerson'],
  additionalProperties: false
};

function toNumber(value: unknown, fallback = 0) {
  const n = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(n) ? n : fallback;
}

export async function generateItinerary(input: ItineraryInput): Promise<GeneratedPlan> {
  const { nights, days: dayCount } = getTripLength(input.startDate, input.endDate);

  const systemPrompt =
  'You are an expert travel planner. Create realistic, personalized itineraries with real, well-known places, ' + 'accurate local pricing in USD, and sensible daily routing. Costs are per the whole travel group, not per person, ' + 'for activities, meals and transit. Hotel nightly cost is per room per night in USD. Keep each note under 90 characters. ' + 'Use 24-hour HH:MM times in chronological order. Respond only with JSON matching the schema.';

  const userPrompt = [
  `Plan a trip to ${input.destination}.`,
  `Dates: ${input.startDate} to ${input.endDate} (${nights} nights, exactly ${dayCount} days).`,
  `Travelers: ${input.travelers}. Total budget: $${input.budget} USD${input.includeFlights ? ' including flights' : ' excluding flights'}.`,
  `Travel style: ${input.style}. Pace: ${input.pace} (Relaxed = 2-3 activities/day, Balanced = 3-4, Packed = 4-5).`,
  `Interests: ${input.interests.join(', ') || 'general sightseeing'}.`,
  input.departureCity ? `Departing from: ${input.departureCity}.` : '',
  input.dietary ? `Dietary needs: ${input.dietary}.` : '',
  input.notes ? `Additional notes: ${input.notes}.` : '',
  `Return exactly ${dayCount} days in the "days" array, each with a short theme and its activities.`,
  'Return exactly 3 hotels matching the travel style, one tagged "Best value", one "Top rated", one "Lowest price" (or similar short tags).',
  `Set flightCostPerPerson to a realistic average round-trip fare per person from ${input.departureCity || 'a major hub'} (0 if flights are not relevant).`,
  'Keep the total of all activity costs plus lodging within the budget where possible.'].

  filter(Boolean).
  join('\n');

  const response = await requestWithRetry(() =>
    getChatCompletion(
      'OPEN_AI',
      'gpt-5.4-mini',
      [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt }],

      {
        max_completion_tokens: 6000,
        reasoning_effort: 'low',
        response_format: {
          type: 'json_schema',
          json_schema: { name: 'TripItinerary', schema: itinerarySchema, strict: true }
        }
      }
    )
  );

  const content: string | undefined = response?.choices?.[0]?.message?.content;
  if (!content) throw new Error('The AI returned an empty itinerary. Please try again.');

  let parsed: any;
  try {
    parsed = JSON.parse(content);
  } catch {
    throw new Error('The AI returned an unreadable itinerary. Please try again.');
  }

  const rawDays: any[] = Array.isArray(parsed?.days) ? parsed.days : [];
  if (rawDays.length === 0) throw new Error('The AI did not return any days. Please try again.');

  const days: ItineraryDay[] = rawDays.slice(0, dayCount).map((d, i) => ({
    id: `day-${i + 1}`,
    day: i + 1,
    date: formatDayLabel(input.startDate, i),
    theme: String(d?.theme ?? `Day ${i + 1}`),
    activities: (Array.isArray(d?.activities) ? d.activities : []).map((a: any, j: number) => ({
      id: `d${i + 1}-a${j + 1}`,
      time: String(a?.time ?? '09:00'),
      title: String(a?.title ?? 'Activity'),
      category: CATEGORIES.includes(a?.category) ? a.category : 'Leisure',
      duration: String(a?.duration ?? ''),
      cost: Math.max(0, Math.round(toNumber(a?.cost))),
      note: String(a?.note ?? '')
    }))
  }));

  const rawHotels: any[] = Array.isArray(parsed?.hotels) ? parsed.hotels : [];
  const hotels: Hotel[] = rawHotels.slice(0, 3).map((h, i) => {
    const img = HOTEL_IMAGES[i % HOTEL_IMAGES.length];
    return {
      id: `hotel-${i + 1}`,
      name: String(h?.name ?? `Hotel ${i + 1}`),
      area: String(h?.area ?? input.destination),
      image: img.image,
      alt: `${String(h?.name ?? 'Hotel')} — ${img.alt}`,
      rating: Math.min(5, Math.max(1, toNumber(h?.rating, 4.3))),
      reviews: Math.max(0, Math.round(toNumber(h?.reviews, 500))),
      nightly: Math.max(1, Math.round(toNumber(h?.nightly, 120))),
      perks: (Array.isArray(h?.perks) ? h.perks : []).map(String).slice(0, 3),
      tag: String(h?.tag ?? 'Recommended')
    };
  });

  if (hotels.length === 0) throw new Error('The AI did not return hotel suggestions. Please try again.');

  return {
    nights,
    days,
    hotels,
    flightCostPerPerson: Math.max(0, Math.round(toNumber(parsed?.flightCostPerPerson)))
  };
}