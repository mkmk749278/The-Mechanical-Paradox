import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {Label, on, Tag} from '../../../lib/remotion/kit';
import {ease, tween} from '../../../lib/remotion/motion';
import {Table} from '../../../lib/remotion/Table';
import {cues} from './cues';
import {Neighborhood} from './Neighborhood';

// One total, two ways to split it: the same money stands on 80 lots, then on 23. The blocks are true to scale and their
// combined height never changes, so the 23 grow by exactly what the 57 lose. $2,070,000 = C16; the split is our arithmetic (C17).

const START = cues.sentence('So what would that do to your bill').from;
const END = cues.sentence('But why is the total so big').from;
export const SPLIT_FRAMES = END - START;
const within = (phrase: string): number => cues.within(phrase, START, END).start - START;
const CUE = {
	total: within('that first total'),
	spread: within('Spread it over all eighty'),
	each: within('twenty-one hundred'),
	again: within('Spread it over twenty-three'),
	big: within("it's seventy-five hundred"),
	same: within('Same total'),
	bottom: within('number at the bottom'),
};

const TOTAL = 2070000;
const PER_UNIT = 1500; // dollars a month to one scene unit of height
const monthly = (homes: number): number => TOTAL / homes / 12;
const usd = (n: number): string => `$${Math.round(n).toLocaleString('en-US')}`;

export const Split: React.FC = () => {
	const f = useCurrentFrame();
	const land = tween(f, CUE.spread, CUE.each + 30, 0, 1, ease.camera);
	const move = tween(f, CUE.again + 20, CUE.big + 50, 0, 1, ease.camera);
	const share80 = monthly(80);
	const drained = share80 * (1 - move);
	const grown = (TOTAL / 12 - drained * 57) / 23; // whatever leaves the 57 lands on the 23
	const swing = tween(f, 0, SPLIT_FRAMES, 0, 1, ease.drift);
	const bottom = on(f, CUE.bottom);
	return (
		<Table light={{x: 0.64, y: 0.47}}>
			<Neighborhood
				view={{yaw: 0.13 - 0.42 * swing, dist: 48 - 3 * swing, tilt: 0.96 - 0.3 * tween(f, CUE.spread, CUE.big, 0, 1), shiftX: -285 - 45 * move, shiftY: 24 - 70 * move}}
				photo={0.2}
				day={0.4}
				look={(p) => {
					const mine = Math.min(1, Math.max(0, land * 1.5 - p.order * 0.4 - random(`split-${p.lot.n}`) * 0.1));
					const keeps = p.lot.g === 'o';
					return {rise: 0, light: keeps ? 1 : 1 - 0.85 * move, pay: 0, stack: (mine * (keeps ? grown : drained)) / PER_UNIT};
				}}
			/>
			<div style={{position: 'absolute', inset: 0, background: `linear-gradient(90deg, ${colors.bg} 0%, ${colors.bg}E6 22%, ${colors.bg}00 46%)`}} />
			<Label x={96} y={84} size={36} color={colors.sub} opacity={on(f, CUE.total)}>FIRST PROPOSAL, ONE YEAR</Label>
			<Label x={96} y={128} size={84} color={colors.text} weight={700} spacing={-2} opacity={on(f, CUE.total)}>{usd(TOTAL)}</Label>
			<Label x={96} y={244} size={36} color={colors.sub} opacity={on(f, CUE.spread)}>DIVIDED BY</Label>
			<Label x={96} y={284} size={132} color={bottom > 0 ? colors.marker : colors.text} weight={700} spacing={-3} opacity={on(f, CUE.spread)}>
				{Math.round(80 - 57 * move)}
				<span style={{fontSize: 44, letterSpacing: 1}}> LOTS</span>
			</Label>
			<Label x={96} y={470} size={36} color={colors.sub} opacity={on(f, CUE.each - 10)}>EACH, PER MONTH</Label>
			<Label x={96} y={510} size={132} color={colors.marker} weight={700} spacing={-3} opacity={on(f, CUE.each - 10)}>{`${move < 0.01 ? '~' : ''}${usd(grown)}`}</Label>
			<Tag x={96} y={822}>ILLUSTRATION</Tag>
			{['Our arithmetic. Blocks to scale.', "Total: the board's email, as", 'quoted by Realtor.com, OCT 2026'].map((t, i) => (
				<Label key={t} x={96} y={898 + i * 38} size={28} color={colors.sub} spacing={0}>{t}</Label>
			))}
		</Table>
	);
};
