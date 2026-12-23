import React from 'react';
import {Img, staticFile, useCurrentFrame} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {Label} from '../../../lib/remotion/kit';
import {ease, tween} from '../../../lib/remotion/motion';
import {Table} from '../../../lib/remotion/Table';

// A page of the recorded Declaration, shown unaltered at 1700 x 2200, marked in the page's own pixels as it is read out.

export type Mark = {/** Frame the marker starts. */ at: number; over?: number; /** x, y, width, height on the page. */ box: readonly [number, number, number, number]; /** Frame it fades to a ghost, when the next line takes over. */ quiet?: number};
export type Focus = {at: number; x: number; y: number; zoom: number};

/** `path` is the camera: it eases from one focus to the next over a second, and always drifts a little. */
export const RecordPage: React.FC<{page: '03' | '18' | '19' | '22' | '23'; book: string; path: Focus[]; marks: Mark[]; length: number; children?: React.ReactNode}> = ({page, book, path, marks, length, children}) => {
	const f = useCurrentFrame();
	const [start] = path;
	if (!start) throw new Error('a record page needs a focus');
	const at = path.slice(1).reduce(
		(c, p) => {
			const t = tween(f, p.at, p.at + 60, 0, 1, ease.camera);
			return {x: c.x + (p.x - c.x) * t, y: c.y + (p.y - c.y) * t, zoom: c.zoom + (p.zoom - c.zoom) * t};
		},
		{x: start.x, y: start.y, zoom: start.zoom},
	);
	const drift = tween(f, 0, length, 0, 1, ease.drift);
	return (
		<Table light={{x: 0.5, y: 0.45}}>
			<div style={{position: 'absolute', inset: 0, perspective: 1600}}>
				<div style={{position: 'absolute', left: 960, top: 430, width: 0, height: 0, transform: `rotateX(${8 - 4 * drift}deg) rotateZ(${-1.4 + 1.1 * drift}deg) scale(${at.zoom * (1 + Math.min(0.14, 0.00019 * f))})`}}>
					<div style={{position: 'absolute', left: -at.x, top: -at.y, width: 1700, height: 2200, background: '#FFFFFF', boxShadow: '0 60px 110px rgba(0,0,0,0.55)'}}>
						<Img src={staticFile(`films/hoa-fees/decl_${page}.jpg`)} style={{width: 1700, height: 2200}} />
						{marks.map(({at: a, over = 30, quiet, box: [x, y, w, h]}) => (
							<div
								key={`${x}-${y}`}
								style={{position: 'absolute', left: x - 8, top: y - 6, width: (w + 16) * tween(f, a, a + over, 0, 1, ease.draw), height: h + 14, background: colors.marker, mixBlendMode: 'multiply', opacity: quiet === undefined ? 1 : 1 - 0.7 * tween(f, quiet, quiet + 20, 0, 1)}}
							/>
						))}
					</div>
				</div>
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 400, background: `linear-gradient(0deg, ${colors.bg} 66%, transparent)`}} />
			{children}
			<Label x={1824} y={984} size={32} color={colors.sub} align="right" spacing={0}>{`Declaration, Catawba County Book 3617, Page ${book}, recorded 01 DEC 2020`}</Label>
		</Table>
	);
};
