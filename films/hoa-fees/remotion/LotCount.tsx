import React from 'react';
import {random, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {Label, on, Tag} from '../../../lib/remotion/kit';
import {ease, physical, tween} from '../../../lib/remotion/motion';
import {Table} from '../../../lib/remotion/Table';
import {cues} from './cues';
import {Neighborhood} from './Neighborhood';

// Hero shot: the neighbourhood's 80 lots, counted on the voice, then the lights of every lot that isn't in the 23 go out.
// Lots are the county's outlines to scale; the houses are simple stand-ins, so the frame says ILLUSTRATION.
// Claims: C15 (56 developer, 1 association, 80 in all), C17 (23).

const START = cues.sentence("We haven't seen the board's own list").from;
const END = cues.sentence('Now here\'s the line').from;
export const LOT_COUNT_FRAMES = END - START;
const at = (phrase: string, after?: string): number => cues.at(phrase, after) - START;
const CUE = {
	counted: at('and we counted'),
	one: at('One lot is listed'),
	rest: at('Twenty-three belong'),
	dev: at('fifty-six are listed'),
	devEnd: cues.end("developer's company", 'fifty-six are listed') - START,
};

const Row: React.FC<{y: number; n: number; text: string; color: string; o: number}> = ({y, n, text, color, o}) => (
	<>
		<Label x={96} y={y} size={112} color={color} weight={700} opacity={o} spacing={-2}>{n}</Label>
		<Label x={98} y={y + 118} size={36} color={colors.text} opacity={o}>{text}</Label>
	</>
);

export const LotCount: React.FC = () => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const sweep = Math.max(30, CUE.devEnd - CUE.dev);
	const swing = tween(f, 0, LOT_COUNT_FRAMES, 0, 1, ease.camera);
	const night = tween(f, CUE.dev, CUE.devEnd, 0, 1);
	const count = (from: number, over: number, to: number): number => Math.round(tween(f, from, from + over, 0, to, ease.draw));

	return (
		<Table light={{x: 0.64, y: 0.47}}>
			<Neighborhood
				view={{yaw: -0.17 + 0.3 * swing, dist: 50 - 2 * swing, tilt: 0.96}}
				photo={0.34 - 0.14 * night}
				day={1 - night}
				look={(p) => {
					const jitter = random(`lot-${p.lot.n}`);
					const outAt = p.lot.g === 'h' ? CUE.one + 14 : CUE.dev + (p.order * 0.8 + jitter * 0.2) * sweep;
					return {
						rise: physical(f, fps, p.order * CUE.counted * 0.8 + jitter * 10),
						light: p.lot.g === 'o' ? 1 : tween(f, outAt, outAt + 9, 1, 0),
						pay: p.lot.g === 'o' ? on(f, CUE.rest + p.order * 40, 16) : 0,
					};
				}}
			/>
			<div style={{position: 'absolute', inset: 0, background: `linear-gradient(90deg, ${colors.bg} 0%, ${colors.bg}E6 22%, ${colors.bg}00 46%)`}} />
			<Row y={72} n={count(CUE.counted - 6, 40, 80)} text="HOUSE LOTS" color={colors.text} o={on(f, CUE.counted - 6)} />
			<Row y={248} n={1} text="THE ASSOCIATION" color={colors.sub} o={on(f, CUE.one)} />
			<Row y={424} n={count(CUE.rest, 40, 23)} text="EVERYONE ELSE" color={colors.marker} o={on(f, CUE.rest)} />
			<Row y={600} n={count(CUE.dev, sweep, 56)} text="DEVELOPER'S COMPANY" color={colors.sub} o={on(f, CUE.dev)} />
			<Tag x={96} y={822}>HOUSES: ILLUSTRATION</Tag>
			{['Catawba County, NC,', 'property search, 23 DEC 2026', 'Outlines, photo: NC OneMap'].map((t, i) => (
				<Label key={t} x={96} y={898 + i * 38} size={28} color={colors.sub} spacing={0}>{t}</Label>
			))}
		</Table>
	);
};
