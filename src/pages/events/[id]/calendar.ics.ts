import type { APIRoute } from 'astro';
import { getEvents, type EventEntry } from '../../../lib/events';
import { toIcs } from '../../../lib/calendar';

export async function getStaticPaths() {
  const events = await getEvents();
  return events.map((event) => ({ params: { id: event.id }, props: { event } }));
}

export const GET: APIRoute<{ event: EventEntry }> = ({ props }) =>
  new Response(toIcs(props.event), {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': `attachment; filename="${props.event.id}.ics"`,
    },
  });
