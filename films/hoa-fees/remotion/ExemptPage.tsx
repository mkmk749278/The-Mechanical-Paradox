import React from 'react';
import {Img, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {Label, on, Tag} from '../../../lib/remotion/kit';
import {ease, tween} from '../../../lib/remotion/motion';
import {Table} from '../../../lib/remotion/Table';
import {cues} from './cues';
import {Neighborhood} from './Neighborhood';

// The recorded page itself, shown as it is: the camera goes from the page to the short list, and each line is marked as it
// is read out. Claims: C12, C15. Document: Declaration, Book 3617 Page 359 (01 DEC 2020).

const START = cues.sentence("Now here's the line").from;
const END = cues.sentence("There's a second line, too").from;
export const EXEMPT_FRAMES = END - START;
const within = (phrase: string): number => cues.within(phrase, START, END).start - START;
const CUE = {list: within('It\'s a short list'), a: within('The common areas'), b: within('Anything handed over'), c: within('any and all property'), who: within('The declarant is'), all: within('As we read it')};

const PAGE = {w: 1700, h: 2200};
/** Lines of the page, in its own pixels: x, y, width, height. */
const LINES: ReadonlyArray<{at: number; box: readonly [number, number, number, number]}> = [
	{at: CUE.a, box: [440, 774, 392, 46]},
	{at: CUE.b, box: [440, 850, 1022, 46]},
	{at: CUE.b + 34, box: [340, 889, 424, 46]},
	{at: CUE.c, box: [440, 965, 732, 48]},
];

/** "All fifty-six", on the ground: the company's lots go dark, everyone else's stay lit. */
const AllOfThem: React.FC = () => {
	const f = useCurrentFrame();
	const t = tween(f, 0, EXEMPT_FRAMES - CUE.all, 0, 1, ease.drift);
	const covers = within('that covers all') - CUE.all;
	return (
		<Table>
			<Neighborhood
				view={{yaw: -0.55 + 0.35 * t, dist: 41 - 7 * t, tilt: 0.7, shiftX: -285, shiftY: 10}}
				photo={0.22}
				day={0.3}
				look={(p) => ({rise: 1, light: p.lot.g === 'd' ? 1 - 0.92 * on(f, covers - 14 + p.order * 40) : 1, pay: 0})}
			/>
			<div style={{position: 'absolute', inset: 0, background: `linear-gradient(90deg, ${colors.bg} 0%, ${colors.bg}D9 24%, ${colors.bg}00 50%)`}} />
			<Label x={96} y={200} size={48} color={colors.sub}>AS WE READ IT</Label>
			<Label x={90} y={270} size={250} color={colors.marker} weight={700} spacing={-8} opacity={on(f, covers)}>56</Label>
			<Label x={98} y={550} size={48} color={colors.text} opacity={on(f, covers + 10)}>LOTS EXEMPT</Label>
			<Tag x={96} y={890}>HOUSES: ILLUSTRATION</Tag>
			<Label x={1824} y={984} size={32} color={colors.sub} align="right" spacing={0}>County property search, 23 DEC 2026 · Book 3617, Page 359</Label>
		</Table>
	);
};

const Page: React.FC = () => {
	const f = useCurrentFrame();
	const into = tween(f, CUE.list - 30, CUE.a + 10, 0, 1, ease.camera);
	const close = tween(f, CUE.c - 30, CUE.c + 40, 0, 1, ease.camera);
	const drift = tween(f, 0, EXEMPT_FRAMES, 0, 1, ease.drift);
	const zoom = 0.62 + 0.5 * into + 0.17 * close + 0.15 * drift;
	const focus = {x: 850 - 20 * into + 10 * close, y: 640 + 190 * into + 150 * close};
	const third = on(f, CUE.c, 20);
	return (
		<Table light={{x: 0.5, y: 0.45}}>
			<div style={{position: 'absolute', inset: 0, perspective: 1600}}>
				<div style={{position: 'absolute', left: 960, top: 430, width: 0, height: 0, transform: `rotateX(${16 - 12 * into}deg) rotateZ(${-3 + 2.4 * into}deg) scale(${zoom})`}}>
					<div style={{position: 'absolute', left: -focus.x, top: -focus.y, width: PAGE.w, height: PAGE.h, boxShadow: '0 60px 110px rgba(0,0,0,0.55)', background: '#FFFFFF'}}>
						<Img src={staticFile('films/hoa-fees/decl_23.jpg')} style={{width: PAGE.w, height: PAGE.h}} />
						{LINES.map(({at, box: [x, y, w, h]}, i) => (
							<div key={y} style={{position: 'absolute', left: x, top: y, width: w * tween(f, at, at + (i === 3 ? 60 : 30), 0, 1, ease.draw), height: h, background: colors.marker, mixBlendMode: 'multiply', opacity: i === 3 ? 1 : 0.75 - 0.5 * third}} />
						))}
					</div>
				</div>
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 400, background: `linear-gradient(0deg, ${colors.bg} 66%, transparent)`}} />
			<Label x={96} y={852} size={56} color={colors.marker} weight={700} spacing={-0.5} opacity={on(f, CUE.who)}>DECLARANT = THE DEVELOPER</Label>
			<Label x={1824} y={984} size={32} color={colors.sub} align="right" spacing={0}>Declaration, Catawba County Book 3617, Page 359, recorded 01 DEC 2020</Label>
		</Table>
	);
};

export const ExemptPage: React.FC = () => (
	<>
		<Sequence durationInFrames={CUE.all}>
			<Page />
		</Sequence>
		<Sequence from={CUE.all}>
			<AllOfThem />
		</Sequence>
	</>
);
