import type { APIRoute, GetStaticPaths } from 'astro';
import type { EventEntry } from '../../../lib/events';
import { eventShareImagePaths, renderEventShareImage } from '../../../lib/shareImage';

export const getStaticPaths = eventShareImagePaths satisfies GetStaticPaths;

export const GET: APIRoute<{ event: EventEntry }> = ({ props }) => renderEventShareImage(props.event, 'landscape');
