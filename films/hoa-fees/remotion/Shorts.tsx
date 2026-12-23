import React, {useMemo} from 'react';
import {random, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {fontStacks} from '../../../lib/remotion/fonts';
import {Label, on, Tag} from '../../../lib/remotion/kit';
import {ease, physical, tween} from '../../../lib/remotion/motion';
import {Table} from '../../../lib/remotion/Table';
import plan from '../shorts.json';
import timing from '../vo/timing.json';
import {cues} from './cues';
import {Neighborhood} from './Neighborhood';
import {Desk3D} from './Paper3D';
import {Chair} from './States';

// Two vertical Shorts on the film's own voice. shorts.json lists which sentences play; the sound is cut from the same list
// (scripts/short_mix.py). Everything that carries a fact stays inside x 60-940, y 200-1500: YouTube's buttons cover the rest.

type Span = {from: number; to: number; at: number};
type Plan = {cuts: number[][]; tail: number};
const spans = (p: Plan): Span[] => {
	let at = 0;
	return p.cuts.map(([a, b]) => {
		const first = timing.sentences[a ?? 0];
		const last = timing.sentences[b ?? 0];
		if (!first || !last) throw new Error('shorts.json names a sentence that is not in the voice');
		const s = {from: first.startFrame - plan.lead, to: last.endFrame + plan.gap, at};
		at += s.to - s.from;
		return s;
	});
};
const lengthOf = (p: Plan): number => spans(p).reduce((n, s) => n + s.to - s.from, 0) + p.tail;
/** The Short's frame at which the film's voice says this phrase. */
const cueIn = (list: Span[]) => (phrase: string): number => {
	for (const s of list) {
		try {
			return cues.within(phrase, s.from, s.to).start - s.from + s.at;
		} catch {
			// not in this cut: try the next one
		}
	}
	throw new Error(`"${phrase}" is not in this Short`);
};

/** The spoken words, a few at a time, with the word being said in yellow. */
const Captions: React.FC<{list: Span[]}> = ({list}) => {
	const f = useCurrentFrame();
	const lines = useMemo(() => {
		const out: Array<Array<{w: string; at: number; end: number}>> = [];
		for (const s of list) {
			let line: Array<{w: string; at: number; end: number}> = [];
			let id = -1;
			for (const w of timing.words) {
				if (w.startFrame < s.from || w.startFrame >= s.to) continue;
				const length = line.reduce((n, x) => n + x.w.length + 1, 0) + w.w.length;
				if (line.length && (w.s !== id || length > 22 || /[,.?]$/.test(line[line.length - 1]?.w ?? ''))) {
					out.push(line);
					line = [];
				}
				id = w.s;
				line.push({w: w.w, at: w.startFrame - s.from + s.at, end: w.endFrame - s.from + s.at});
			}
			if (line.length) out.push(line);
		}
		return out;
	}, [list]);
	const line = lines.filter((l) => (l[0]?.at ?? 0) <= f + 2).pop();
	if (!line || f > (line[line.length - 1]?.end ?? 0) + 26) return null;
	return (
		<div style={{position: 'absolute', left: 60, width: 880, top: 1290, textAlign: 'center', fontFamily: fontStacks.display, fontWeight: 900, fontSize: 62, lineHeight: 1.1, color: colors.text, textShadow: '0 4px 18px rgba(0,0,0,0.85)'}}>
			{line.map((w, k) => <span key={w.at} style={{color: f >= w.at - 2 && f < (line[k + 1]?.at ?? w.end + 4) - 2 ? colors.marker : colors.text}}>{w.w} </span>)}
		</div>
	);
};

const Shade: React.FC<{top: number; bottom: number}> = ({top, bottom}) => (
	<div style={{position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${colors.bg} 0, ${colors.bg}F2 ${top * 0.86}px, ${colors.bg}00 ${top}px, ${colors.bg}00 ${bottom}px, ${colors.bg}E6 ${bottom + 170}px, ${colors.bg} 100%)`}} />
);

const TALL = {w: 1080, h: 1920};

// 1. The same total over 80 lots, then over 23 (C16, C17; the vote C15).
const SPLIT = spans(plan.shorts.HoaShortSplit);
export const SHORT_SPLIT_FRAMES = lengthOf(plan.shorts.HoaShortSplit);
const TOTAL = 2070000;
const usd = (n: number): string => `$${Math.round(n).toLocaleString('en-US')}`;

export const ShortSplit: React.FC = () => {
	const f = useCurrentFrame();
	const c = useMemo(() => {
		const at = cueIn(SPLIT);
		return {gone: at("That one didn't last"), voted: at('two thousand five hundred instead'), total: at('Take that first total'), spread: at('Spread it over all eighty'), each: at("it's about twenty-one"), again: at('Spread it over twenty-three'), big: at("it's seventy-five hundred"), bottom: at('number at the bottom')};
	}, []);
	const end = SHORT_SPLIT_FRAMES - plan.shorts.HoaShortSplit.tail;
	const t = tween(f, 0, SHORT_SPLIT_FRAMES, 0, 1, ease.drift);
	const b = on(f, c.total - 6);
	const land = tween(f, c.spread, c.each + 30, 0, 1, ease.camera);
	const move = tween(f, c.again + 20, c.big + 50, 0, 1, ease.camera);
	const drained = (TOTAL / 960) * (1 - move);
	const grown = (TOTAL / 12 - drained * 57) / 23;
	const ask = on(f, end);
	return (
		<Table light={{x: 0.5, y: 0.52}}>
			<Neighborhood
				frame={TALL}
				view={{yaw: 1.2 + 0.5 * t, dist: 104 - 12 * t, tilt: 0.92 - 0.2 * land, shiftX: 40 * move, shiftY: -60}}
				photo={0.4 - 0.2 * b}
				day={0.7}
				look={(p) => {
					const mine = Math.min(1, Math.max(0, land * 1.5 - p.order * 0.4 - random(`split-${p.lot.n}`) * 0.1));
					const keeps = p.lot.g === 'o';
					return {rise: 1 - b, light: keeps ? 1 : 1 - 0.85 * move, pay: 0, stack: (mine * (keeps ? grown : drained)) / 1500};
				}}
			/>
			<Shade top={860} bottom={1240} />
			<div style={{position: 'absolute', inset: 0, opacity: 1 - b}}>
				<Label x={60} y={230} size={46} color={colors.text}>ONE HOA&apos;S FIRST PROPOSAL</Label>
				<Label x={60} y={290} size={230} color={colors.charge} weight={700} spacing={-10}>$7,500</Label>
				<div style={{position: 'absolute', left: 50, top: 420, height: 18, width: 800 * tween(f, c.gone, c.gone + 22, 0, 1, ease.draw), background: colors.text}} />
				<Label x={60} y={560} size={46} color={colors.text}>{f < c.gone ? 'A MONTH, OCTOBER 2026' : 'NOT ADOPTED'}</Label>
				<Label x={60} y={640} size={80} color={colors.marker} weight={700} spacing={-2} opacity={on(f, c.voted)}>VOTED: $2,500</Label>
			</div>
			<div style={{position: 'absolute', inset: 0, opacity: b * (1 - ask)}}>
				<Label x={60} y={220} size={42} color={colors.sub}>FIRST PROPOSAL, ONE YEAR</Label>
				<Label x={60} y={270} size={104} color={colors.text} weight={700} spacing={-3}>{usd(TOTAL)}</Label>
				<Label x={60} y={398} size={104} color={f >= c.bottom ? colors.marker : colors.text} weight={700} spacing={-3} opacity={on(f, c.spread)}>÷ {Math.round(80 - 57 * move)} LOTS</Label>
				<Label x={60} y={530} size={150} color={colors.marker} weight={700} spacing={-6} opacity={on(f, c.each - 10)}>{`${move < 0.01 ? '~' : ''}${usd(grown)}`}</Label>
				<Label x={60} y={696} size={42} color={colors.sub} opacity={on(f, c.each - 10)}>EACH, PER MONTH</Label>
			</div>
			<div style={{position: 'absolute', inset: 0, opacity: ask}}>
				<Label x={60} y={260} size={130} color={colors.marker} weight={900} font="display" spacing={-3}>Why 23?</Label>
				<Label x={60} y={430} size={52} color={colors.text} weight={700} spacing={-1}>We read the 45-page rules.</Label>
				<Label x={60} y={500} size={52} color={colors.text} weight={700} spacing={-1}>Full film on the channel.</Label>
			</div>
			<Captions list={SPLIT} />
			<Tag x={60} y={1450}>ILLUSTRATION</Tag>
			<Label x={60} y={1518} size={30} color={colors.sub} spacing={0}>Our arithmetic. Figures: Realtor.com, OCT 2026</Label>
		</Table>
	);
};

// 2. The empty chair (C13): under North Carolina's planned community law a budget stands unless most of ALL owners reject it.
const CHAIR = spans(plan.shorts.HoaShortChair);
export const SHORT_CHAIR_FRAMES = lengthOf(plan.shorts.HoaShortChair);
const SEATS = Array.from({length: 48}, (_, i) => ({i, x: ((i % 6) - 2.5) * 1.0, z: (Math.floor(i / 6) - 3.5) * 1.18, here: random(`short-seat-${i}`) < 0.36}));
const HERE = SEATS.filter((s) => s.here).length;
const NEED = SEATS.length / 2 + 1;

export const ShortChair: React.FC = () => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const c = useMemo(() => {
		const at = cueIn(CHAIR);
		return {no: at('you all vote it down'), right: at('You can do that'), law: at("Under this state's law"), yes: at("doesn't need a yes"), pass: at('It passes unless'), all: at('all the lot owners'), room: at('Not just the people'), empty: at('your empty chair')};
	}, []);
	const end = SHORT_CHAIR_FRAMES - plan.shorts.HoaShortChair.tail;
	const t = tween(f, 0, SHORT_CHAIR_FRAMES, 0, 1, ease.drift);
	const votes = Math.round(tween(f, c.no, c.no + 34, 0, HERE));
	const law = on(f, c.law);
	const tally = on(f, c.pass);
	const lost = on(f, c.empty);
	const ask = on(f, end);
	return (
		<Table light={{x: 0.5, y: 0.55}}>
			<Desk3D width={1080} height={1920} shot={{from: [3.4 - 5.6 * t, 11.6 - 1.6 * t, 17.8 - 2.2 * t], to: [0, 1.0, 0]}}>
				{SEATS.map((s) => (
					<Chair key={s.i} sign={colors.charge} x={s.x} z={s.z} turn={(random(`turn-${s.i}`) - 0.5) * 0.18} paddle={s.here ? physical(f, fps, c.no - 16 + random(`up-${s.i}`) * 24) : 0} ghost={!s.here && f >= c.empty + random(`gh-${s.i}`) * 30 ? 1 : 0} />
				))}
			</Desk3D>
			<Shade top={860} bottom={1240} />
			<div style={{position: 'absolute', inset: 0, opacity: 1 - law}}>
				<Label x={60} y={230} size={46} color={colors.text}>YOUR HOA&apos;S NEW BUDGET</Label>
				<Label x={60} y={300} size={150} color={colors.charge} weight={900} font="display" spacing={-3}>Vote it</Label>
				<Label x={60} y={450} size={150} color={colors.charge} weight={900} font="display" spacing={-3}>down?</Label>
			</div>
			<div style={{position: 'absolute', inset: 0, opacity: law * (1 - ask)}}>
				<Label x={60} y={220} size={46} color={colors.text} weight={700}>NORTH CAROLINA</Label>
				<Label x={60} y={276} size={36} color={colors.sub}>PLANNED COMMUNITIES</Label>
				<Label x={60} y={350} size={96} color={colors.marker} weight={900} font="display" spacing={-2} opacity={on(f, c.yes) * (1 - lost)}>No &quot;yes&quot; needed</Label>
				<Label x={60} y={350} size={96} color={colors.marker} weight={900} font="display" spacing={-2} opacity={lost}>Budget passes</Label>
				{/* The bar is every owner; the red part is who said no; the line is what it takes. */}
				<div style={{position: 'absolute', left: 60, top: 580, width: 880, height: 74, background: lost > 0.5 ? colors.marker : colors.bg_lift, opacity: tally}}>
					<div style={{width: `${(100 * votes) / SEATS.length}%`, height: '100%', background: colors.charge}} />
				</div>
				<div style={{position: 'absolute', left: 60 + (880 * NEED) / SEATS.length, top: 562, width: 8, height: 110, background: colors.text, opacity: on(f, c.all)}} />
				<Label x={60} y={510} size={42} color={colors.text} weight={700} opacity={tally}>{votes} SAY NO</Label>
				<Label x={940 - 387} y={510} size={42} color={colors.text} weight={700} opacity={on(f, c.all)}>{NEED} OF {SEATS.length} NEEDED</Label>
				<Label x={60} y={682} size={38} color={colors.sub} opacity={on(f, c.room)}>Out of every owner, not the room</Label>
			</div>
			<div style={{position: 'absolute', inset: 0, opacity: ask}}>
				<Label x={60} y={250} size={112} color={colors.marker} weight={900} font="display" spacing={-3}>Your state?</Label>
				<Label x={60} y={400} size={52} color={colors.text} weight={700} spacing={-1}>Yours may be different.</Label>
				<Label x={60} y={470} size={52} color={colors.text} weight={700} spacing={-1}>Full film on the channel.</Label>
			</div>
			<Captions list={CHAIR} />
			<Tag x={60} y={1450}>EXAMPLE MEETING · ILLUSTRATION</Tag>
			<Label x={60} y={1518} size={30} color={colors.sub} spacing={0}>N.C. Gen. Stat. 47F-3-103(c)</Label>
		</Table>
	);
};
