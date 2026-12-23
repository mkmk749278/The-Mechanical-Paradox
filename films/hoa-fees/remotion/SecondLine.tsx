import React from 'react';
import {Sequence, useCurrentFrame} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {Label, on, Svg, Tag} from '../../../lib/remotion/kit';
import {ease, tween} from '../../../lib/remotion/motion';
import {Table} from '../../../lib/remotion/Table';
import {cues} from './cues';
import {Neighborhood} from './Neighborhood';
import {RecordPage} from './RecordPage';

// The first-lived-in rule (C30), then the caveat in full: not paying the fee is not paying nothing (C35), with no figure
// and no budget seen. The caveat sits straight after the exemption (treatment, fairness lines).

const START = cues.sentence("There's a second line, too").from;
const SOME = cues.sentence('So some of those lots').from;
const HOLD = cues.sentence('And hold on').from;
const END = cues.sentence('So what would that do to your bill').from;
export const SECOND_LINE_FRAMES = END - START;
const within = (phrase: string): number => cues.within(phrase, START, END).start;

const Rule: React.FC = () => {
	const f = useCurrentFrame();
	const first = within('until somebody first') - START;
	return (
		<RecordPage
			page="19"
			book="355"
			length={SOME - START}
			path={[
				{at: 0, x: 850, y: 1700, zoom: 0.8},
				{at: 40, x: 860, y: 1860, zoom: 1.24},
			]}
			marks={[
				{at: within("A house doesn't owe") - START, box: [1000, 1896, 449, 29]},
				{at: within("A house doesn't owe") - START + 30, over: 60, box: [252, 1934, 793, 30]},
				{at: first, over: 40, box: [1062, 1934, 386, 30]},
			]}
		>
			<Label x={96} y={852} size={56} color={colors.marker} weight={700} spacing={-0.5} opacity={on(f, first)}>NOBODY HAS LIVED THERE YET = NO FEE YET</Label>
		</RecordPage>
	);
};

/** Street level among houses nobody has lived in yet. Which lots those are is not public, so none is singled out. */
const Unlived: React.FC = () => {
	const f = useCurrentFrame();
	const t = tween(f, 0, HOLD - SOME, 0, 1);
	return (
		<Table>
			<Neighborhood
				view={{yaw: 0.75 - 0.3 * t, dist: 17 - 3 * t, tilt: 0.32, x: 2 - 2 * t, z: 2, shiftX: 0, shiftY: 120}}
				photo={0.14}
				day={0}
				look={() => ({rise: 1, light: 0.1, pay: 0})}
			/>
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 420, background: `linear-gradient(0deg, ${colors.bg} 45%, transparent)`}} />
			<Label x={96} y={800} size={56} color={colors.marker} weight={700} spacing={-0.5}>NOBODY HAS LIVED THERE YET = NO FEE YET</Label>
			<Label x={96} y={876} size={40} color={colors.text} opacity={on(f, 14)}>May cover some of the same lots</Label>
			<Tag x={96} y={960}>ILLUSTRATION</Tag>
			<Label x={1824} y={984} size={28} color={colors.sub} align="right" spacing={0}>Declaration, Book 3617, Page 355</Label>
		</Table>
	);
};

const Caveat: React.FC = () => {
	const f = useCurrentFrame() + HOLD;
	const nothing = within('the same as paying nothing');
	const lawyer = within("the association's lawyer");
	const paid = within('had paid the costs');
	const why = within("He said that's because");
	const figure = within('The report gives no figure');
	const budget = within("we haven't seen the full budget");
	const ruling = within('we found no ruling');
	const t = tween(f, HOLD, END, 0, 1);
	const rise = tween(f, paid, paid + 70, 0, 1, ease.camera);
	const h = 560 * rise;
	const base = 850;
	return (
		<Table>
			<Neighborhood
				view={{yaw: 0.45 - 1.0 * t, dist: 42 - 11 * t, tilt: 0.78, shiftX: 330, shiftY: 10}}
				photo={0.26}
				day={0.3}
				look={(p) => ({rise: 1, light: p.lot.g === 'o' ? 1 : 0.12 + 0.3 * on(f, paid, 60) * (p.lot.g === 'd' ? 1 : 0), pay: p.lot.g === 'o' ? 0.9 : 0})}
			/>
			<div style={{position: 'absolute', inset: 0, background: `linear-gradient(270deg, ${colors.bg} 0%, ${colors.bg}E6 34%, ${colors.bg}00 62%)`}} />
			{/* A column with no number in it: the amount is not public that we could find. */}
			<Svg>
				<rect x={1130} y={base - h} width={250} height={h} fill={colors.keep} opacity={0.16} />
				<rect x={1130} y={base - h} width={250} height={h} fill="none" stroke={colors.keep} strokeWidth={5} strokeDasharray="20 14" opacity={rise > 0.02 ? 1 : 0} />
			</Svg>
			<Label x={1255} y={base - 380} size={200} color={colors.text} weight={700} align="center" opacity={on(f, figure)}>?</Label>
			<Label x={1130} y={130} size={56} color={colors.text} weight={700} spacing={-0.5} opacity={on(f, within('Not paying the fee')) * (1 - on(f, lawyer - 20))}>NO FEE</Label>
			<Label x={1130} y={200} size={56} color={colors.marker} weight={700} spacing={-0.5} opacity={on(f, nothing) * (1 - on(f, lawyer - 20))}>IS NOT THE SAME AS $0</Label>
			<Label x={1130} y={130} size={36} color={colors.sub} opacity={on(f, lawyer)}>ASSOCIATION&apos;S LAWYER, JUN 2026</Label>
			<Label x={1130} y={184} size={38} color={colors.text} weight={700} opacity={on(f, paid)}>Developer paid costs for years</Label>
			<Label x={1404} y={330} size={36} color={colors.text} opacity={on(f, why)}>because so many</Label>
			<Label x={1404} y={376} size={36} color={colors.text} opacity={on(f, why)}>owners weren&apos;t paying</Label>
			<Label x={1404} y={490} size={36} color={colors.marker} opacity={on(f, figure)}>no figure given</Label>
			<Label x={1404} y={550} size={36} color={colors.marker} opacity={on(f, budget)}>full budget not seen</Label>
			<Label x={1404} y={650} size={36} color={colors.text} opacity={on(f, ruling)}>no ruling found that</Label>
			<Label x={1404} y={696} size={36} color={colors.text} opacity={on(f, ruling)}>it breaks a rule</Label>
			<Tag x={96} y={890}>ILLUSTRATION</Tag>
			<Label x={1824} y={984} size={28} color={colors.sub} align="right" spacing={0}>Source: WSOC-TV, 19 JUN 2026 · Photo: NC OneMap</Label>
		</Table>
	);
};

export const SecondLine: React.FC = () => (
	<>
		<Sequence durationInFrames={SOME - START}>
			<Rule />
		</Sequence>
		<Sequence from={SOME - START} durationInFrames={HOLD - SOME}>
			<Unlived />
		</Sequence>
		<Sequence from={HOLD - START}>
			<Caveat />
		</Sequence>
	</>
);
