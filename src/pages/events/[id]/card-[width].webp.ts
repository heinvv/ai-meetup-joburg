import type { APIRoute, GetStaticPaths } from 'astro';
import type { EventEntry } from '../../../lib/events';
import { eventCardImagePaths, renderEventCardImage } from '../../../lib/shareImage';

export const getStaticPaths = eventCardImagePaths satisfies GetStaticPaths;

export const GET: APIRoute<{ event: EventEntry; width: number }> = ({ props }) => renderEventCardImage(props.event, props.width);
