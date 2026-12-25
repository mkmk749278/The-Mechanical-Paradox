import React, {useMemo} from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {fontStacks} from '../../../lib/remotion/fonts';
import {useFontsReady} from '../../hoa-fees/remotion/Paper3D';
import {Label, on} from '../../../lib/remotion/kit';
import {ease, tween} from '../../../lib/remotion/motion';
import plan from '../shorts.json';
import timing from '../vo/timing.json';
import {HangingBill} from './Bills3D';
import {cues} from './cues';
import {Stage} from './Set3D';

// Two vertical Shorts on the film's own voice (scripts/short_mix.py cuts the sound from the same shorts.json). The bill and
// real pictures carry them (PLAYBOOK §8.3). Facts stay inside x 60-940, y 200-1500: YouTube's buttons cover the rest.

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

const src = (file: string): string => staticFile(`films/electric-bill/${file}`);
const TALL = {w: 1080, h: 1920};
type Look = {x: number; y: number; zoom: number};

/** A real picture filling the tall frame, moving slowly from one framing to another. `size` is the file's own size. */
const Real: React.FC<{file: string; size: [number, number]; from: Look; to: Look; length: number; video?: boolean; dim?: number}> = ({file, size: [w, h], from, to, length, video, dim = 0}) => {
	const f = useCurrentFrame();
	const t = tween(f, 0, length, 0, 1, ease.drift);
	const mixed = (a: number, b: number): number => a + (b - a) * t;
	const s = Math.max(TALL.w / w, TALL.h / h) * mixed(from.zoom, to.zoom);
	const left = Math.min(0, Math.max(TALL.w - w * s, TALL.w / 2 - mixed(from.x, to.x) * w * s));
	const top = Math.min(0, Math.max(TALL.h - h * s, TALL.h / 2 - mixed(from.y, to.y) * h * s));
	const style: React.CSSProperties = {position: 'absolute', left: 0, top: 0, width: w, height: h, maxWidth: 'none', transformOrigin: '0 0', transform: `translate(${left}px, ${top}px) scale(${s})`};
	return (
		<AbsoluteFill style={{backgroundColor: colors.bg, overflow: 'hidden'}}>
			{video ? <OffthreadVideo src={src(file)} muted style={style} /> : <Img src={src(file)} style={style} />}
			<AbsoluteFill style={{backgroundColor: colors.bg, opacity: dim}} />
			<AbsoluteFill style={{background: `linear-gradient(180deg, ${colors.bg}E6 0%, ${colors.bg}B3 24%, ${colors.bg}00 40%, ${colors.bg}00 58%, ${colors.bg}CC 72%, ${colors.bg} 92%)`}} />
		</AbsoluteFill>
	);
};

/** Widths in ems, measured on stills: keeps a heading inside x 60-940. */
const ems = (t: string): number => [...t].reduce((n, ch) => n + (/[0-9+$A-Z]/.test(ch) ? 0.66 : 0.49), 0);
const Head: React.FC<{y: number; size?: number; color?: string; at: number; children: string}> = ({y, size = 104, color = colors.text, at, children}) => (
	<Label x={60} y={y} size={Math.min(size, Math.floor(880 / ems(children)))} font="display" weight={900} spacing={-2} color={color} opacity={on(useCurrentFrame(), at)}>{children}</Label>
);
const Credit: React.FC<{children: React.ReactNode}> = ({children}) => <Label x={60} y={1500} size={30} color={colors.sub} spacing={0}>{children}</Label>;
const Shot: React.FC<{from: number; to: number; children: React.ReactNode}> = ({from, to, children}) => <Sequence from={from} durationInFrames={to - from}>{children}</Sequence>;

// 1. The fire station on your bill (E01 the two estimates, the state's words on capacity).
const STATION = spans(plan.shorts.BillShortStation);
export const SHORT_STATION_FRAMES = lengthOf(plan.shorts.BillShortStation);

const TwoBills: React.FC<{c: Record<'one' | 'two' | 'more' | 'main' | 'cap', number>}> = ({c}) => {
	const f = useCurrentFrame();
	const wide = tween(f, c.two - 40, c.two + 14, 0, 1, ease.camera);
	const close = tween(f, c.main - 24, c.main + 50, 0, 1, ease.camera);
	const drift = tween(f, 0, c.cap + 90, 0, 1, ease.drift);
	const x = -2.35 + 2.35 * wide + 2.35 * close;
	return (
		<AbsoluteFill style={{backgroundColor: colors.bg}}>
			<Stage frame={TALL} from={[x + 0.5 - drift, -1 + 2 * close, 17.4 + 9 * wide - 13.4 * close - 0.8 * drift]} to={[x, -1.1 + 2.35 * close, 0]} fov={36} fog={[34, 70]} ground={false}>
				<HangingBill p={[-2.35, 3, 0]} turn={0.06} look={{total: '$156', month: 'Before June 1, 2025', supply: 0, torn: 0, ask: 0}} />
				<HangingBill p={[2.35, 3 + 16 * (1 - wide), 0]} turn={-0.06} look={{total: '$183', month: 'From June 1, 2025', supply: tween(f, c.main, c.main + 26, 0, 1, ease.draw), torn: 0, ask: tween(f, c.main + 60, c.main + 76, 0, 1) * (1 - tween(f, c.cap - 6, c.cap + 4, 0, 1)), inside: tween(f, c.cap + 4, c.cap + 18, 0, 1)}} />
				<pointLight position={[0, 5, 9]} intensity={90} distance={34} color="#FFE8BF" />
			</Stage>
			<AbsoluteFill style={{background: `linear-gradient(180deg, ${colors.bg}00 60%, ${colors.bg}F2 67%, ${colors.bg} 78%)`}} />
		</AbsoluteFill>
	);
};

export const ShortStation: React.FC = () => {
	const f = useCurrentFrame();
	const ready = useFontsReady();
	const c = useMemo(() => {
		const at = cueIn(STATION);
		return {one: at('hundred and fifty-six'), two: at('hundred and eighty-three'), more: at('Twenty-seven dollars more'), main: at('main reason'), cap: at("It's called capacity"), think: at('Think of a fire station'), pay: at("You don't only pay"), crew: at('You pay for the crew'), night: at('all night'), power: at('Capacity is that')};
	}, []);
	const end = SHORT_STATION_FRAMES - plan.shorts.BillShortStation.tail;
	if (!ready) return null;
	const bills = c.one - 18;
	return (
		<AbsoluteFill style={{backgroundColor: colors.bg}}>
			<Shot from={0} to={bills}>
				<Real file="sh_meter.jpg" size={[1280, 960]} from={{x: 0.43, y: 0.5, zoom: 1}} to={{x: 0.45, y: 0.54, zoom: 1.12}} length={bills} />
			</Shot>
			<Shot from={bills} to={c.think - 12}>
				<TwoBills c={{one: c.one - bills, two: c.two - bills, more: c.more - bills, main: c.main - bills, cap: c.cap - bills}} />
			</Shot>
			<Shot from={c.think - 12} to={c.crew - 10}>
				<Real file="sh_engine.jpg" size={[1280, 720]} from={{x: 0.5, y: 0.5, zoom: 1}} to={{x: 0.5, y: 0.5, zoom: 1.08}} length={c.crew - c.think} />
			</Shot>
			<Shot from={c.crew - 10} to={c.power - 10}>
				<Real file="sh_bay.jpg" size={[1280, 854]} from={{x: 0.4, y: 0.5, zoom: 1}} to={{x: 0.5, y: 0.55, zoom: 1.1}} length={c.power - c.crew} />
			</Shot>
			<Shot from={c.power - 10} to={SHORT_STATION_FRAMES}>
				<Real file="sh_plant.mp4" video size={[1500, 1500]} from={{x: 0.5, y: 0.45, zoom: 1.02}} to={{x: 0.5, y: 0.45, zoom: 1.16}} length={SHORT_STATION_FRAMES - c.power} dim={0.35 * on(f, end)} />
			</Shot>
			{f < bills ? <><Head y={220} at={-30}>Same power.</Head><Head y={336} at={-30} color={colors.marker}>Bigger bill.</Head></> : null}
			{f >= bills && f < c.main - 24 ? (
				<>
					<Head y={210} size={150} at={c.more} color={colors.marker}>+$27 a month</Head>
					<Label x={60} y={390} size={40} color={colors.text} spacing={0} opacity={on(f, c.two)}>Average New Jersey home, 2025</Label>
				</>
			) : null}
			{f >= c.main && f < c.think - 12 ? <><Head y={210} at={c.main}>The main reason?</Head><Head y={326} size={128} at={c.cap} color={colors.marker}>Capacity</Head></> : null}
			{f >= c.think - 12 && f < c.crew - 10 ? <Head y={220} at={c.think}>Not only for fires</Head> : null}
			{f >= c.crew - 10 && f < c.power - 10 ? <><Head y={220} at={c.crew}>For the crew</Head><Head y={336} at={c.night} color={colors.marker}>All night. In case.</Head></> : null}
			{f >= c.power - 10 && f < end ? <><Head y={220} at={c.power}>Power plants, paid</Head><Head y={336} at={c.power + 30} color={colors.marker}>to be ready</Head></> : null}
			{f >= end ? <><Head y={260} size={92} at={end} color={colors.marker}>So who moved in?</Head><Head y={410} size={60} at={end + 10}>Full film on the channel.</Head></> : null}
			<Captions list={STATION} />
			<Credit>{f >= bills && f < c.think - 12 ? 'State estimates, 650 kWh. Example bills' : 'Stock pictures, for illustration'}</Credit>
		</AbsoluteFill>
	);
};

// 2. A 2029 price that counts data centers still to come (E16, E44).
const FORECAST = spans(plan.shorts.BillShortForecast);
export const SHORT_FORECAST_FRAMES = lengthOf(plan.shorts.BillShortForecast);

export const ShortForecast: React.FC = () => {
	const f = useCurrentFrame();
	const ready = useFontsReady();
	const c = useMemo(() => {
		const at = cueIn(FORECAST);
		return {auction: at('set at an auction'), that: at('That auction'), year: at('twenty twenty-nine'), so: at('So it runs on a forecast'), lot: at('a lot of data centers'), how: at('How much of that'), four: at('four parts in ten'), six: at('other six'), will: at('Will it all get built'), nobody: at('Nobody knows')};
	}, []);
	const end = SHORT_FORECAST_FRAMES - plan.shorts.BillShortForecast.tail;
	if (!ready) return null;
	const site = c.how - 12;
	const last = c.will - 12;
	return (
		<AbsoluteFill style={{backgroundColor: colors.bg}}>
			<Shot from={0} to={c.so - 12}>
				<Real file="sh_pylon.mp4" video size={[1500, 1500]} from={{x: 0.52, y: 0.5, zoom: 1}} to={{x: 0.52, y: 0.5, zoom: 1.14}} length={c.so} />
			</Shot>
			<Shot from={c.so - 12} to={site}>
				<Real file="ph_ashburn.jpg" size={[1920, 1225]} from={{x: 0.3, y: 0.55, zoom: 1.08}} to={{x: 0.52, y: 0.6, zoom: 1.08}} length={site - c.so} />
			</Shot>
			<Shot from={site} to={last}>
				<Real file="map_mecklenburg.jpg" size={[3600, 3600]} from={{x: 0.48, y: 0.5, zoom: 1}} to={{x: 0.48, y: 0.52, zoom: 1.12}} length={last - site} dim={0.25} />
			</Shot>
			<Shot from={last} to={SHORT_FORECAST_FRAMES}>
				<Real file="map_henrico.jpg" size={[4000, 4000]} from={{x: 0.52, y: 0.42, zoom: 1.5}} to={{x: 0.45, y: 0.5, zoom: 1.15}} length={SHORT_FORECAST_FRAMES - last} dim={0.35 * on(f, end)} />
			</Shot>
			{f < c.that - 8 ? <><Head y={220} at={-30}>Part of a power bill</Head><Head y={336} at={-30} color={colors.marker}>is set years early</Head></> : null}
			{f >= c.that - 8 && f < c.so - 12 ? <><Head y={220} at={c.that}>The newest price is for</Head><Head y={330} size={260} at={c.year} color={colors.marker}>2029</Head></> : null}
			{f >= c.so - 12 && f < site ? <><Head y={220} at={c.so}>It runs on a forecast</Head><Head y={336} at={c.lot} color={colors.marker}>full of data centers</Head></> : null}
			{f >= site && f < last ? (
				<>
					<Head y={220} at={c.how}>Already there in July?</Head>
					{f < c.six - 6 ? <Head y={336} at={c.four} color={colors.marker}>About 4 in 10</Head> : <Head y={336} at={c.six} color={colors.charge}>6 in 10: still to come</Head>}
					{Array.from({length: 10}, (_, i) => {
						const there = i < 4;
						const lit = there ? on(f, c.four + i * 7) : on(f, c.six + (i - 4) * 7);
						return <div key={i} style={{position: 'absolute', left: 60 + (i % 5) * 178, top: 850 + Math.floor(i / 5) * 178, width: 156, height: 156, boxSizing: 'border-box', borderRadius: 14, border: `6px ${there ? 'solid' : 'dashed'} ${lit > 0.02 ? (there ? colors.marker : colors.charge) : colors.text}`, backgroundColor: there ? colors.marker : colors.bg, opacity: there ? 0.35 + 0.65 * lit : 0.55 + 0.35 * lit}} />;
					})}
				</>
			) : null}
			{f >= last && f < end ? <><Head y={220} at={c.will}>Will it all be built?</Head><Head y={336} size={130} at={c.nobody} color={colors.marker}>Nobody knows</Head></> : null}
			{f >= end ? <><Head y={250} size={104} at={end} color={colors.marker}>Who pays if not?</Head><Head y={390} size={60} at={end + 10}>Full film on the channel.</Head></> : null}
			<Captions list={FORECAST} />
			<Credit>{f < c.that - 8 ? 'New Jersey to Chicago. Stock clip' : f < c.so - 12 ? 'PJM auction, 22 DEC 2026. Stock clip' : f < site ? 'Ashburn, Virginia. Photo: T. Christopher' : f < last ? 'Market monitor, 17 DEC 2026. Photo: USDA' : 'Henrico County, Virginia, JUN 2025. USDA'}</Credit>
		</AbsoluteFill>
	);
};
