import React from 'react';
import {Img, staticFile, useCurrentFrame} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {Label} from '../../../lib/remotion/kit';
import {ease, tween} from '../../../lib/remotion/motion';
import {Table} from '../../../lib/remotion/Table';
import type {Box} from './pages';

// A web page or statute shown as it is, on the desk, with the quoted words marked as they are said.

type Page = {file: string; w: number; h: number};
export type Say = {/** Frame the first word is said. */ at: number; /** Frames the marker takes over all its lines. */ over?: number; boxes: readonly Box[]; quiet?: number};
/** The camera: what to centre on (page pixels) and how large. */
export type Stop = {at: number; x: number; y: number; zoom: number};

export const centre = (boxes: readonly Box[]): {x: number; y: number} => {
	const x0 = Math.min(...boxes.map((b) => b[0]));
	const x1 = Math.max(...boxes.map((b) => b[0] + b[2]));
	const y0 = Math.min(...boxes.map((b) => b[1]));
	const y1 = Math.max(...boxes.map((b) => b[1] + b[3]));
	return {x: (x0 + x1) / 2, y: (y0 + y1) / 2};
};

export const PageShot: React.FC<{page: Page; stops: Stop[]; says: Say[]; length: number; source: string; /** The film's folder in public/films. */ dir?: string; children?: React.ReactNode}> = ({page, stops, says, length, source, dir = 'hoa-fees', children}) => {
	const f = useCurrentFrame();
	const [first] = stops;
	if (!first) throw new Error('a page needs a camera stop');
	const at = stops.slice(1).reduce(
		(c, p) => {
			const t = tween(f, p.at - 20, p.at + 40, 0, 1, ease.camera);
			return {x: c.x + (p.x - c.x) * t, y: c.y + (p.y - c.y) * t, zoom: c.zoom + (p.zoom - c.zoom) * t};
		},
		{x: first.x, y: first.y, zoom: first.zoom},
	);
	const drift = tween(f, 0, length, 0, 1, ease.drift);
	return (
		<Table light={{x: 0.5, y: 0.42}}>
			<div style={{position: 'absolute', inset: 0, perspective: 1600}}>
				<div style={{position: 'absolute', left: 960, top: 420, width: 0, height: 0, transform: `rotateX(${8 - 4 * drift}deg) rotateZ(${-1.2 + 0.9 * drift}deg) scale(${at.zoom * (1 + Math.min(0.14, 0.00019 * f))})`}}>
					<div style={{position: 'absolute', left: -at.x, top: -at.y, width: page.w, height: page.h, background: '#FFFFFF', boxShadow: '0 60px 110px rgba(0,0,0,0.55)', outline: '60px solid #FFFFFF'}}>
						<Img src={staticFile(`films/${dir}/${page.file}`)} style={{width: page.w, height: page.h}} />
						{says.flatMap(({at: a, over = 40, boxes, quiet}) => {
							const total = boxes.reduce((s, b) => s + b[2], 0);
							let before = 0;
							return boxes.map(([x, y, w, h]) => {
								const s = a + (over * before) / total;
								before += w;
								return <div key={`${a}-${x}-${y}`} style={{position: 'absolute', left: x - 6, top: y - 2, width: (w + 12) * tween(f, s, s + (over * w) / total, 0, 1), height: h + 4, background: colors.marker, mixBlendMode: 'multiply', opacity: quiet === undefined ? 1 : 1 - 0.7 * tween(f, quiet, quiet + 20, 0, 1)}} />;
							});
						})}
					</div>
				</div>
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 420, background: `linear-gradient(0deg, ${colors.bg} 66%, transparent)`}} />
			{children}
			<Label x={1824} y={984} size={32} color={colors.sub} align="right" spacing={0}>{source}</Label>
		</Table>
	);
};

/** Two lines under a page: what it means, and who says so. */
export const Under: React.FC<{main: React.ReactNode; sub?: React.ReactNode; o: number; color?: string}> = ({main, sub, o, color = colors.marker}) => (
	<>
		<Label x={96} y={838} size={56} color={color} weight={700} spacing={-0.5} opacity={o}>{main}</Label>
		{sub ? <Label x={96} y={914} size={38} color={colors.text} opacity={o}>{sub}</Label> : null}
	</>
);
