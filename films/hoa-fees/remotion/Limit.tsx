import React from 'react';
import {Sequence, useCurrentFrame} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {Label, on, Tag} from '../../../lib/remotion/kit';
import {ease, tween} from '../../../lib/remotion/motion';
import {Table} from '../../../lib/remotion/Table';
import {cues} from './cues';
import {Neighborhood} from './Neighborhood';
import {RecordPage} from './RecordPage';

// The limit that hasn't started: 20% a year on paper (C10), but only after developer control ends, and control lasts while
// the developer holds any portion of the land, however small (C11). $1,250 plus 20% is $1,500: our arithmetic on C02.

const START = cues.sentence("You'd think your rules would have a limit").from;
const PAGE = cues.sentence("Here's how that sentence starts").from;
const WHEN = cues.sentence('And when does that end').from;
const ONE = cues.sentence('One lot is enough').from;
const END = cues.sentence('Okay').from;
export const LIMIT_FRAMES = END - START;
const within = (phrase: string): number => cues.within(phrase, START, END).start;

const Cap: React.FC = () => {
	const f = useCurrentFrame() + START;
	const twenty = within('Twenty percent a year');
	const on1250 = within('On twelve hundred');
	const most = within('fifteen hundred at most');
	const where = within('So where did the limit go');
	const t = tween(f, START, PAGE, 0, 1, ease.drift);
	const px = 0.24;
	const base = 850;
	const grow = tween(f, on1250, on1250 + 40, 0, 1, ease.arrive);
	const cap = tween(f, most, most + 36, 0, 1, ease.draw);
	const burst = tween(f, where, where + 50, 0, 1, ease.camera);
	return (
		<Table>
			<Neighborhood model={false} photo={0.3} look={() => ({rise: 0, light: 0, pay: 0})} view={{yaw: 0.2 - 0.4 * t, dist: 38 - 14 * t, tilt: 1, shiftX: 0, shiftY: 0}} />
			<div style={{position: 'absolute', inset: 0, background: colors.bg, opacity: 0.25 + 0.4 * on(f, twenty - 20, 30)}} />
			<Label x={960} y={400} size={200} color={colors.text} weight={700} align="center" spacing={-6} opacity={on(f, START + 12) * (1 - on(f, twenty - 14))}>A LIMIT?</Label>
			<Label x={96} y={150} size={240} color={colors.text} weight={700} spacing={-8} opacity={on(f, twenty)}>20%</Label>
			<Label x={104} y={430} size={48} color={colors.text} opacity={on(f, twenty + 16)}>THE MOST IT CAN</Label>
			<Label x={104} y={490} size={48} color={colors.text} opacity={on(f, twenty + 16)}>RISE IN A YEAR</Label>
			<div style={{position: 'absolute', left: 960, top: base - 1250 * px * grow, width: 240, height: 1250 * px * grow, background: colors.sub}} />
			<Label x={1080} y={base - 1250 * px + 24} size={62} color={colors.ink} weight={700} align="center" spacing={-2} opacity={grow}>$1,250</Label>
			<Label x={1080} y={870} size={36} color={colors.text} align="center" opacity={grow}>2026</Label>
			{/* The vote, at the same scale, goes straight past the line. */}
			<div style={{position: 'absolute', left: 1400, top: base - (1500 + 1000 * burst) * px * cap, width: 240, height: (1500 + 1000 * burst) * px * cap, background: colors.marker}} />
			<div style={{position: 'absolute', left: 900, top: base - 1500 * px - 3, width: 900 * cap, height: 6, background: colors.text}} />
			<Label x={1816} y={base - 1500 * px + 14} size={36} color={colors.text} align="right" opacity={cap}>LIMIT</Label>
			<Label x={1520} y={base - (1500 + 1000 * burst) * px - 96} size={72} color={colors.text} weight={700} align="center" spacing={-2} opacity={cap}>{`$${Math.round(1500 + 1000 * burst).toLocaleString('en-US')}`}</Label>
			<Label x={1520} y={870} size={36} color={colors.text} align="center" opacity={cap}>{burst < 0.5 ? '20% MORE' : 'VOTED'}</Label>
			<Tag x={96} y={890} opacity={on(f, on1250)}>OUR ARITHMETIC</Tag>
			<Label x={1824} y={984} size={32} color={colors.sub} align="right" spacing={0}>Limit: Declaration, Book 3617, Page 354 · Fees: WSOC-TV</Label>
		</Table>
	);
};

const After: React.FC = () => {
	const f = useCurrentFrame();
	const sentence = within('After the declarant') - PAGE;
	const word = within('After So as') - PAGE;
	const asleep = within('the limit is asleep') - PAGE;
	return (
		<RecordPage
			page="18"
			book="354"
			length={WHEN - PAGE}
			path={[
				{at: 0, x: 850, y: 1000, zoom: 0.72},
				{at: 30, x: 850, y: 1240, zoom: 1.2},
				{at: word - 10, x: 1090, y: 1250, zoom: 1.75},
			]}
			marks={[
				{at: sentence, over: 14, box: [1069, 1282, 72, 30]},
				{at: sentence + 14, over: 50, quiet: word, box: [1160, 1282, 288, 30]},
				{at: sentence + 60, over: 40, quiet: word, box: [250, 1320, 238, 30]},
			]}
		>
			<Label x={96} y={852} size={56} color={colors.marker} weight={700} spacing={-0.5} opacity={on(f, word)}>&quot;AFTER&quot;</Label>
			<Label x={96} y={924} size={40} color={colors.text} opacity={on(f, asleep)}>While the developer is in control, there is no 20% limit</Label>
		</RecordPage>
	);
};

const Until: React.FC = () => {
	const f = useCurrentFrame();
	const every = within('has let go of every') - WHEN;
	const small = within('no matter how small') - WHEN;
	return (
		<RecordPage
			page="03"
			book="339"
			length={ONE - WHEN}
			path={[
				{at: 0, x: 850, y: 760, zoom: 0.86},
				{at: 40, x: 850, y: 510, zoom: 1.24},
			]}
			marks={[
				{at: 50, over: 40, quiet: small, box: [350, 472, 1100, 30]},
				{at: every, over: 60, quiet: small, box: [251, 510, 1040, 30]},
				{at: small, over: 24, box: [918, 510, 374, 30]},
			]}
		>
			<Label x={96} y={852} size={56} color={colors.marker} weight={700} spacing={-0.5} opacity={on(f, every)}>CONTROL ENDS WITH THE LAST PIECE OF LAND</Label>
		</RecordPage>
	);
};

const OneLot: React.FC = () => {
	const f = useCurrentFrame();
	const t = tween(f, 0, END - ONE, 0, 1, ease.drift);
	return (
		<Table>
			<Neighborhood
				view={{yaw: 0.35 - 0.3 * t, dist: 26 - 7 * t, tilt: 0.7, x: -2.2 * (0.4 + 0.6 * t), z: 2.1 * (0.4 + 0.6 * t), shiftX: -300, shiftY: 0}}
				photo={0.16}
				day={0}
				look={(p) => ({rise: 1, light: p.lot.n === 46 ? 1 : 0.05, pay: p.lot.n === 46 ? on(f, 4) : 0})}
			/>
			<div style={{position: 'absolute', inset: 0, background: `linear-gradient(90deg, ${colors.bg}F2 0%, ${colors.bg}B3 24%, ${colors.bg}00 52%)`}} />
			<Label x={90} y={330} size={250} color={colors.marker} weight={700} spacing={-8} opacity={on(f, 0)}>1</Label>
			<Label x={98} y={610} size={48} color={colors.text} opacity={on(f, 0)}>LOT KEEPS CONTROL</Label>
			<Tag x={96} y={890}>ILLUSTRATION</Tag>
		</Table>
	);
};

export const Limit: React.FC = () => (
	<>
		<Sequence durationInFrames={PAGE - START}>
			<Cap />
		</Sequence>
		<Sequence from={PAGE - START} durationInFrames={WHEN - PAGE}>
			<After />
		</Sequence>
		<Sequence from={WHEN - START} durationInFrames={ONE - WHEN}>
			<Until />
		</Sequence>
		<Sequence from={ONE - START}>
			<OneLot />
		</Sequence>
	</>
);
