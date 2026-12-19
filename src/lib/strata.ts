/**
 * Posts sit in soil horizons: the newest post is in the leaf litter (O),
 * and every new post pushes the older ones one layer deeper.
 */
export interface Horizon {
	letter: string;
	layer: string;
	background: string;
}

const HORIZONS: Horizon[] = [
	{ letter: 'O', layer: 'the leaf litter', background: '#BFE5D0' },
	{ letter: 'A', layer: 'the topsoil', background: '#D3EEDF' },
	{ letter: 'B', layer: 'the subsoil', background: '#D3E9F7' },
	{ letter: 'C', layer: 'the weathered rock', background: '#E6F3FB' },
];

// Everything older than the first four rests on bedrock, in two alternating
// shades so the wavy edge between neighbouring posts stays visible.
const BEDROCK = ['#EEF7FC', '#F6FBFE'];

/** The horizon for the post at `depth` (0 = newest). */
export function horizonAt(depth: number): Horizon {
	return (
		HORIZONS[depth] ?? {
			letter: 'R',
			layer: 'the bedrock',
			background: BEDROCK[(depth - HORIZONS.length) % BEDROCK.length],
		}
	);
}

// The wavy top edge of each layer, drawn in a 1280 × 30 box.
const EDGES = [
	'M0 22C200 4 380 6 620 18s420 10 660-6v18H0z',
	'M0 10C240 26 420 24 660 10s400-8 620 8v12H0z',
	'M0 20C180 4 440 8 640 18s440 6 640-10v22H0z',
	'M0 8C260 24 460 22 700 12s380-6 580 6v12H0z',
];

export const edgeAt = (depth: number) => EDGES[depth % EDGES.length];
