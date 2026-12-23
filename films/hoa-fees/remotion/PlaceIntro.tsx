import React from 'react';
import {useCurrentFrame} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {Label, on} from '../../../lib/remotion/kit';
import {ease, tween} from '../../../lib/remotion/motion';
import {Table} from '../../../lib/remotion/Table';
import {cues} from './cues';
import {Neighborhood} from './Neighborhood';

// The real place: the state's aerial photo, tilting down from straight above. The fee and the national middle land on their
// words, their columns true to scale. Claims: C02 ($1,250), C21 ($135, 2024, US homeowners).

const START = cues.sentence('This is Magnolia Cove').from;
const END = cues.sentence('Then, in October').from;
export const PLACE_FRAMES = END - START;
const within = (phrase: string): number => cues.within(phrase, START, END).start - START;
const CUE = {place: within('Magnolia Cove'), fee: within('twelve hundred'), median: within('a hundred thirty-five')};

const Column: React.FC<{x: number; value: number; text: string; sub: string; color: string; t: number; h: number}> = ({x, value, text, sub, color, t, h}) => (
	<>
		<div style={{position: 'absolute', left: x, bottom: 210, width: 200, height: h * t, background: color, boxShadow: '0 20px 40px rgba(0,0,0,0.5)'}} />
		<Label x={x + 100} y={1080 - 210 - h * t - 118} size={92} color={colors.text} weight={700} spacing={-2} align="center" opacity={Math.min(1, t * 3)}>{`$${Math.round(value * t).toLocaleString('en-US')}`}</Label>
		<Label x={x + 100} y={884} size={36} color={colors.text} align="center" opacity={Math.min(1, t * 3)}>{text}</Label>
		<Label x={x + 100} y={930} size={28} color={colors.sub} align="center" spacing={0} opacity={Math.min(1, t * 3)}>{sub}</Label>
	</>
);

export const PlaceIntro: React.FC = () => {
	const f = useCurrentFrame();
	const t = tween(f, 0, PLACE_FRAMES, 0, 1, ease.camera);
	const dim = tween(f, CUE.fee - 30, CUE.fee + 10, 0, 1);
	const scale = 500 / 1250;
	return (
		<Table>
			<Neighborhood model={false} photo={0.95 - 0.35 * dim} look={() => ({rise: 0, light: 0, pay: 0})} view={{yaw: 0.12 - 0.3 * t, dist: 43 - 14 * t, tilt: 1.42 - 0.5 * t, z: -2, shiftX: 0, shiftY: 0}} />
			<div style={{position: 'absolute', inset: 0, background: `linear-gradient(90deg, rgba(11,28,23,${0.9 * dim}) 0%, rgba(11,28,23,${0.62 * dim}) 45%, transparent 75%)`}} />
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 170, background: `linear-gradient(0deg, ${colors.bg}D9, transparent)`}} />
			<div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 380, background: `linear-gradient(180deg, ${colors.bg}F2 45%, transparent)`}} />
			<Label x={96} y={84} size={64} color={colors.text} weight={800} font="display" opacity={on(f, CUE.place)}>MAGNOLIA COVE</Label>
			<Label x={98} y={162} size={36} color={colors.text} opacity={on(f, CUE.place + 14)}>Catawba County, North Carolina</Label>
			<Column x={170} value={1250} text="THIS H.O.A." sub="a month, summer 2026" color={colors.marker} t={tween(f, CUE.fee, CUE.fee + 44, 0, 1, ease.arrive)} h={1250 * scale} />
			<Column x={700} value={135} text="US MEDIAN" sub="US homeowners who pay a fee, 2024" color={colors.sub} t={tween(f, CUE.median, CUE.median + 36, 0, 1, ease.arrive)} h={135 * scale} />
			<Label x={1824} y={984} size={28} color={colors.text} align="right" spacing={0} opacity={0.9}>Photo: NC OneMap, 10 MAR 2026</Label>
			<Label x={96} y={984} size={28} color={colors.sub} spacing={0} opacity={on(f, CUE.median)}>US median: Census Bureau</Label>
		</Table>
	);
};
