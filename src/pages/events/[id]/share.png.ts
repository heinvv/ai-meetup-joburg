import type { APIRoute, GetStaticPaths } from 'astro';
import { getEvents, type EventEntry } from '../../../lib/events';
import { renderShareImage } from '../../../lib/social';

export const getStaticPaths = (async () => {
  const events = await getEvents();
  return events.map((event) => ({ params: { id: event.id }, props: { event } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ event: EventEntry }> = ({ props }) => renderShareImage(props.event.data.banner);
