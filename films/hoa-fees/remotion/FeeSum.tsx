import React from 'react';
import {Sequence, useCurrentFrame} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {Label, on, Tag} from '../../../lib/remotion/kit';
import {ease, tween} from '../../../lib/remotion/motion';
import {Table} from '../../../lib/remotion/Table';
import {cues} from './cues';
import {Neighborhood} from './Neighborhood';
import {Desk3D, printed, Sheet, SHEET, useFontsReady, write} from './Paper3D';

// The fee ladder (was, is, proposed, voted), then the sum: $2,070,000 over $90,000 is 23, and 80 less 23 leaves 57.
// Claims: C01, C02, C05, C33, C16; the division is our arithmetic (C17).

const START = cues.sentence('Then, in October').from;
const SUM = cues.sentence("It's just two figures").from;
const END = cues.sentence("We haven't seen the board's own list").from;
export const FEE_SUM_FRAMES = END - START;
const within = (phrase: string): number => cues.within(phrase, START, END).start;

const Ladder: React.FC = () => {
	const f = useCurrentFrame() + START;
	const big = within('Seven thousand five hundred');
	const gone = within("That one didn't last");
	const voted = within('voted for');
	const unseen = within("We haven't seen the math");
	const first = within('But the board did explain');
	const t = tween(f, START, SUM, 0, 1, ease.drift);
	const back = tween(f, first, first + 30, 0, 1);
	// One scale for every column. The view pulls back as the proposal grows, so the older fees shrink honestly.
	const top = tween(f, big, big + 80, 1500, 8000, ease.camera);
	const px = (usd: number): number => (usd / top) * 600;
	const cols = [
		{x: 150, usd: 158, name: 'ABOUT 2021', note: 'one resident says', grow: 1, color: colors.sub, hollow: 0, o: 1 - back},
		{x: 560, usd: 1250, name: '2026', note: 'the fee this year', grow: 1, color: colors.sub, hollow: 0, o: 1 - 0.6 * back},
		{x: 970, usd: 7500, name: 'PROPOSED', note: 'October 2026, not adopted', grow: tween(f, big, big + 80, 0, 1, ease.camera), color: colors.charge, hollow: tween(f, gone, gone + 24, 0, 1) * (1 - back), o: on(f, big, 10)},
		{x: 1420, usd: 2500, name: 'VOTED', note: 'from January 2027', grow: tween(f, voted, voted + 50, 0, 1, ease.arrive), color: colors.marker, hollow: 0, o: on(f, voted, 10) * (1 - 0.6 * back)},
	];
	return (
		<Table>
			<Neighborhood model={false} photo={0.24} look={() => ({rise: 0, light: 0, pay: 0})} view={{yaw: -0.18 + 0.5 * t, dist: 30 + 8 * t, tilt: 0.9, shiftX: 0, shiftY: 0}} />
			<div style={{position: 'absolute', inset: 0, background: `${colors.bg}8C`}} />
			{/* On "the first one", the view goes in to the column being explained. */}
			<div style={{position: 'absolute', inset: 0, transform: `scale(${1 + 0.16 * tween(f, first, SUM, 0, 1)})`, transformOrigin: '1085px 880px'}}>
			{cols.map((c) => (
				<div key={c.name} style={{opacity: c.o}}>
					<div style={{position: 'absolute', left: c.x, bottom: 250, width: 230, height: px(c.usd) * c.grow, background: c.color, opacity: 1 - 0.88 * c.hollow, boxShadow: '0 20px 40px rgba(0,0,0,0.5)'}} />
					<div style={{position: 'absolute', left: c.x, bottom: 250, width: 230, height: px(c.usd) * c.grow, border: `4px dashed ${c.color}`, boxSizing: 'border-box', opacity: c.hollow}} />
					<Label x={c.x + 115} y={1080 - 250 - px(c.usd) * c.grow - 104} size={82} color={colors.text} weight={700} spacing={-2} align="center">{`$${Math.round(c.usd * c.grow).toLocaleString('en-US')}`}</Label>
					<Label x={c.x + 115} y={846} size={38} color={colors.text} align="center" weight={700}>{c.name}</Label>
					<Label x={c.x + 115} y={896} size={28} color={colors.text} align="center" spacing={0}>{c.note}</Label>
				</div>
			))}
			</div>
			<Label x={96} y={64} size={40} color={colors.text}>THE FEE, PER MONTH</Label>
			<Label x={1535} y={440} size={36} color={colors.marker} align="center" opacity={on(f, unseen) * (1 - back)}>we haven&apos;t seen the math</Label>
			<Label x={96} y={984} size={32} color={colors.sub} spacing={0}>Sources: WSOC-TV, Realtor.com, the association&apos;s statement · Photo: NC OneMap</Label>
		</Table>
	);
};

const Sum: React.FC = () => {
	const f = useCurrentFrame() + SUM;
	const ready = useFontsReady();
	const total = within('two million, seventy');
	const share = within('ninety thousand');
	const over = within('put one over');
	const answer = within('Twenty-three');
	const eighty = within('But there are eighty');
	const rest = within('other fifty-seven');
	const p = {
		a: tween(f, SUM + 20, SUM + 50, 0, 1),
		b: tween(f, total, total + 40, 0, 1),
		c: tween(f, share - 60, share - 30, 0, 1),
		d: tween(f, share, share + 34, 0, 1),
		bar: tween(f, over, over + 40, 0, 1, ease.draw),
		mark: tween(f, answer - 6, answer + 14, 0, 1, ease.draw),
		ans: tween(f, answer, answer + 14, 0, 1),
	};
	const slide = tween(f, eighty - 60, eighty + 6, 0, 1, ease.camera);
	const down = tween(f, over - 10, answer, 0, 1, ease.camera);
	const slow = tween(f, SUM, END, 0, 1, ease.drift);
	return (
		<Table light={{x: 0.5 - 0.15 * slide, y: 0.5}}>
			{ready ? <Desk3D shot={{from: [0.5 + 2.1 * slide - 0.7 * slow, 7.3 + 1.3 * slide, 4.0 + 1.2 * down + 0.6 * slide], to: [0.05 + 2.1 * slide, 0, -0.55 + 1.1 * down]}}>
				{(
					<Sheet
						turn={-0.05 + 0.07 * slow}
						state={Object.values(p).map((v) => v.toFixed(3)).join()}
						draw={(g) => {
							printed(g, p.a, () => write(g, 'TOTAL TO COLLECT FROM OWNERS', 90, 230, {size: 60}));
							printed(g, p.b, () => write(g, '$2,070,000', 90, 440, {size: 200, font: 'display', max: 1220}));
							g.fillStyle = colors.ink;
							g.fillRect(90, 520, (SHEET.w - 180) * p.bar, 16);
							printed(g, p.c, () => write(g, "EACH LOT'S SHARE, ONE YEAR", 90, 640, {size: 60}));
							printed(g, p.d, () => write(g, '$90,000', 90, 850, {size: 200, font: 'display', max: 1220}));
							g.fillStyle = colors.marker;
							g.fillRect(50, 960, (SHEET.w - 100) * p.mark, 460);
							printed(g, p.ans, () => {
								write(g, '= 23', 90, 1320, {size: 400, font: 'display', max: 800});
								write(g, 'LOTS', 970, 1300, {size: 120, font: 'display'});
							});
						}}
					/>
				)}
			</Desk3D> : null}
			{/* 80 lots as 80 small houses: 23 stay lit, 57 are the question. */}
			<div style={{position: 'absolute', left: 1170, top: 150, width: 720, opacity: on(f, eighty)}}>
				{Array.from({length: 80}, (_, i) => {
					const lit = i < 23;
					const seen = on(f, eighty + i * 0.7, 8);
					const dark = lit ? 0 : on(f, rest - 30 + (i - 23) * 0.6, 8);
					return <div key={i} style={{position: 'absolute', left: (i % 10) * 66, top: Math.floor(i / 10) * 64, width: 50, height: 50, transform: `scale(${seen})`, background: lit ? colors.marker : colors.text, opacity: 1 - 0.78 * dark, clipPath: 'polygon(50% 0, 100% 40%, 100% 100%, 0 100%, 0 40%)'}} />;
				})}
			</div>
			<Label x={1170} y={690} size={56} color={colors.text} weight={700} opacity={on(f, eighty) * (1 - on(f, rest - 20))}>80 HOUSE LOTS</Label>
			<Label x={1170} y={680} size={130} color={colors.text} weight={700} spacing={-3} opacity={on(f, rest)}>57?</Label>
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 120, background: `linear-gradient(0deg, ${colors.bg} 55%, transparent)`}} />
			<Tag x={96} y={900}>OUR ARITHMETIC</Tag>
			<Label x={96} y={996} size={32} color={colors.sub} spacing={0}>The board&apos;s first proposal, as quoted by Realtor.com, OCT 2026</Label>
		</Table>
	);
};

export const FeeSum: React.FC = () => (
	<>
		<Sequence durationInFrames={SUM - START}>
			<Ladder />
		</Sequence>
		<Sequence from={SUM - START}>
			<Sum />
		</Sequence>
	</>
);
