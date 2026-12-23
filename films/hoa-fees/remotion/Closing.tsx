import React from 'react';
import {Img, random, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Bill} from '../../../lib/remotion/Bill';
import {channel, colors} from '../../../lib/remotion/brand';
import {fontStacks} from '../../../lib/remotion/fonts';
import {Label, on, Tag} from '../../../lib/remotion/kit';
import {Mark} from '../../../lib/remotion/Mark';
import {ease, physical, tween} from '../../../lib/remotion/motion';
import {Table} from '../../../lib/remotion/Table';
import {cues} from './cues';
import {Neighborhood} from './Neighborhood';

// What the viewer does with it: the recorded Declaration searched for three words, each landing on its real line; then the
// whole film as one sum (the costs over the homes); then the next bill and the sign-off.

const START = cues.sentence('So before you sign for a house').from;
const UK = cues.sentence("If you're in the U.K.").from;
const NEXT = cues.sentence('Next time, a bill').from;
const SAID = cues.sentence('And a charge on it').to;
const OUTRO = SAID + 30;
export const CLOSING_FRAMES = OUTRO + 600 - START;
const within = (phrase: string): number => cues.within(phrase, START, SAID + 60).start;

const PAGES = ['03', '18', '19', '22', '23'] as const;
const STEP = 2260;
const top = (page: (typeof PAGES)[number]): number => PAGES.indexOf(page) * STEP;

const Search: React.FC = () => {
	const f = useCurrentFrame() + START;
	const words = [
		{type: 'declarant', at: within('declarant'), tells: within("who's in control"), page: '03', box: [360, 472, 135, 29], name: 'DECLARANT', say: "Who's in control?"},
		{type: 'exempt', at: within('exempt'), tells: within("who doesn't pay"), page: '23', box: [450, 669, 104, 29], name: 'EXEMPT', say: "Who doesn't pay?"},
		{type: 'increase', at: within('increase'), tells: within("if there's a limit"), page: '18', box: [1039, 1320, 112, 29], name: 'INCREASE', say: 'Is there a limit yet?'},
	] as const;
	const open = within('open your long document');
	const bar = within('Just search it');
	const three = within('three words');
	const scan = within('ask for a copy');
	const dev = within('Some documents just say developer');
	const [w0, w1, w2] = words;
	const spot = (w: (typeof words)[number]): {x: number; y: number} => ({x: w.box[0] + w.box[2] / 2, y: top(w.page) + w.box[1]});
	// The camera: down through the pages while the document is "long", then from hit to hit.
	const stops = [
		{at: w0.at - 34, over: 46, ...spot(w0), zoom: 1.34},
		{at: w1.at - 34, over: 46, ...spot(w1), zoom: 1.34},
		{at: w2.at - 34, over: 46, ...spot(w2), zoom: 1.34},
	];
	const cam = stops.reduce(
		(c, p) => {
			const t = tween(f, p.at, p.at + p.over, 0, 1, ease.camera);
			return {x: c.x + (p.x - c.x) * t, y: c.y + (p.y - c.y) * t, zoom: c.zoom + (p.zoom - c.zoom) * t};
		},
		{x: 850, y: 420 + tween(f, START, open, 0, 500) + tween(f, open, bar + 40, 0, 7600, ease.camera), zoom: 0.92},
	);
	const drift = tween(f, START, UK, 0, 1, ease.drift);
	const blur = Math.min(5, stops.reduce((s, p) => s + (f > p.at && f < p.at + p.over ? 5 * Math.sin((Math.PI * (f - p.at)) / p.over) : 0), 0));
	const word = [...words].reverse().find((w) => f >= w.at - 30);
	const typed = word ? word.type.slice(0, Math.floor(tween(f, word.at - 24, word.at + 10, 0, word.type.length + 0.01))) : '';
	const seen = on(f, bar - 6);
	return (
		<Table light={{x: 0.5, y: 0.45}}>
			<div style={{position: 'absolute', inset: 0, perspective: 1600}}>
				<div style={{position: 'absolute', left: 960, top: 480, width: 0, height: 0, filter: blur > 0.05 ? `blur(${blur}px)` : undefined, transform: `rotateX(${9 - 5 * drift}deg) rotateZ(${-1.6 + 1.8 * drift}deg) scale(${cam.zoom * (1 + 0.2 * drift + 0.12 * tween(f, w2.at, UK, 0, 1))})`}}>
					{PAGES.map((p) => (
						<div key={p} style={{position: 'absolute', left: -cam.x, top: top(p) - cam.y, width: 1700, height: 2200, background: '#FFFFFF', boxShadow: '0 40px 90px rgba(0,0,0,0.5)'}}>
							<Img src={staticFile(`films/hoa-fees/decl_${p}.jpg`)} style={{width: 1700, height: 2200}} />
							{words.filter((w) => w.page === p).map(({at, box: [x, y, w, h]}) => (
								<div key={at} style={{position: 'absolute', left: x - 8, top: y - 6, width: (w + 16) * tween(f, at + 8, at + 24, 0, 1, ease.draw), height: h + 14, background: colors.marker, mixBlendMode: 'multiply'}} />
							))}
						</div>
					))}
				</div>
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 250, background: `linear-gradient(180deg, ${colors.bg} 40%, transparent)`, opacity: seen}} />
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 380, background: `linear-gradient(0deg, ${colors.bg} 72%, transparent)`, opacity: 0.5 + 0.5 * seen}} />
			<div style={{position: 'absolute', left: 460, top: 62 - 40 * (1 - seen), width: 1000, height: 104, borderRadius: 52, background: colors.text, opacity: seen, boxShadow: '0 20px 50px rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', gap: 30, paddingLeft: 40, boxSizing: 'border-box'}}>
				<svg width={48} height={48} viewBox="0 0 48 48" fill="none" stroke={colors.ink} strokeWidth={6} strokeLinecap="round">
					<circle cx={20} cy={20} r={14} />
					<path d="M31 31 L43 43" />
				</svg>
				<div style={{fontFamily: fontStacks.mono, fontWeight: 700, fontSize: 56, color: colors.ink, letterSpacing: -1}}>
					{typed}
					<span style={{opacity: f % 60 < 34 ? 1 : 0, color: colors.ledger}}>|</span>
				</div>
			</div>
			<div style={{position: 'absolute', left: 560, top: 184, width: 800, height: 70, borderRadius: 35, background: colors.bg, opacity: on(f, scan) * (1 - on(f, w0.at - 40))}}><Label x={400} y={12} size={38} color={colors.text} align="center" weight={700}>A SCAN? GET A SEARCHABLE COPY</Label></div>
			<div style={{position: 'absolute', left: 560, top: 184, width: 800, height: 70, borderRadius: 35, background: colors.bg, opacity: on(f, dev) * (1 - on(f, w1.at - 40))}}><Label x={400} y={12} size={38} color={colors.text} align="center" weight={700}>OR &quot;DEVELOPER&quot;</Label></div>
			{words.map((w, i) => {
				const x = 96 + i * 590;
				const hit = on(f, w.at);
				return (
					<React.Fragment key={w.name}>
						<div style={{position: 'absolute', left: x, top: 806, width: 540, height: 8, background: colors.sub, opacity: 0.45 * on(f, three + i * 7)}} />
						<div style={{position: 'absolute', left: x, top: 806, width: 540 * tween(f, w.at, w.at + 24, 0, 1, ease.draw), height: 8, background: colors.marker}} />
						<Label x={x} y={836} size={58} color={colors.sub} weight={700} opacity={on(f, three + i * 7) * (1 - hit)}>{`${i + 1}`}</Label>
						<Label x={x} y={836} size={58} color={colors.marker} weight={700} spacing={-0.5} opacity={hit}>{w.name}</Label>
						<Label x={x} y={910} size={40} color={colors.text} spacing={-0.5} opacity={on(f, w.tells)}>{w.say}</Label>
					</React.Fragment>
				);
			})}
			<Label x={1824} y={996} size={32} color={colors.sub} align="right" spacing={0} opacity={seen}>Declaration, Catawba County Book 3617, recorded 01 DEC 2020</Label>
		</Table>
	);
};

const HomesSum: React.FC = () => {
	const f = useCurrentFrame() + UK;
	const {fps} = useVideoConfig();
	const other = within('your lease will use other words');
	const how = within('How many homes');
	const by = within('divided by');
	const equal = within('is it split equally');
	const everybody = within('everybody looks at the top');
	const items = [
		{at: within('The lawyers'), name: 'THE LAWYERS'},
		{at: within('the roof'), name: 'THE ROOF'},
		{at: within('the grass'), name: 'THE GRASS'},
	];
	const bottom = within('look at the bottom');
	const both = within('You need both');
	const bill = within('to make your bill');
	const t = tween(f, UK, NEXT, 0, 1, ease.drift);
	const line = tween(f, by, by + 40, 0, 1, ease.draw);
	const uk = on(f, UK + 6) * (1 - on(f, how - 20));
	const ukT = tween(f, UK, how, 0, 1, ease.drift);
	const dim = 1 - 0.75 * tween(f, everybody - 20, everybody + 20, 0, 1) * (1 - tween(f, bottom - 6, bottom + 20, 0, 1));
	const close = tween(f, bottom, both, 0, 1, ease.camera);
	return (
		<Table light={{x: 0.5, y: 0.7}}>
			<div style={{position: 'absolute', inset: 0, opacity: dim}}>
				<Neighborhood
					view={{yaw: -0.5 + 0.7 * t, dist: 47 - 5 * t - 3 * close - 5 * tween(f, both, NEXT, 0, 1), tilt: 0.5, shiftX: 0, shiftY: -230 + 20 * close}}
					photo={0}
					day={0.55}
					look={(p) => {
						const uneven = tween(f, equal, equal + 30, 0, 1) * (1 - tween(f, both - 20, both + 10, 0, 1));
						const here = physical(f, fps, how - 10 + p.order * 40 + random(`c-${p.lot.n}`) * 12);
						const skip = random(`u-${p.lot.n}`) < 0.5;
						return {rise: here, light: 0.6 + 0.4 * here * (skip ? 1 - uneven : 1), pay: (skip ? 1 - uneven : 1) * on(f, by + p.order * 30)};
					}}
				/>
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 520, background: `linear-gradient(180deg, ${colors.bg} 45%, transparent)`}} />
			<div style={{position: 'absolute', left: 960, top: 130, width: 760, height: 900, opacity: uk, transform: `perspective(1600px) translateY(${(1 - physical(f, fps, UK - 4)) * 500}px) rotateX(${14 - 8 * ukT}deg) rotateZ(${4 - 3 * ukT}deg) scale(${1 + 0.1 * ukT})`, background: `linear-gradient(180deg, #FFFFFF, ${colors.paper})`, boxShadow: '0 50px 90px rgba(0,0,0,0.6)'}}>
				<Label x={60} y={60} size={76} color={colors.ink} weight={900} font="display" spacing={-1}>LEASE</Label>
				{[0, 1, 2, 4, 5, 6, 7].map((i) => <div key={i} style={{position: 'absolute', left: 60, top: 210 + i * 84, width: 640 - (i % 3) * 70, height: 10, background: colors.rule}} />)}
				<div style={{position: 'absolute', left: 48, top: 432, width: 560 * tween(f, other, other + 34, 0, 1, ease.draw), height: 74, background: colors.marker}} />
				<Label x={60} y={438} size={54} color={colors.ink} weight={700} spacing={-1} opacity={on(f, other - 10)}>SERVICE CHARGE</Label>
			</div>
			<Label x={96} y={330} size={76} color={colors.text} weight={700} spacing={-1} opacity={uk}>IN THE UK</Label>
			<Label x={96} y={430} size={52} color={colors.marker} weight={700} spacing={-1} opacity={uk * on(f, other)}>Other words</Label>
			<Label x={96} y={500} size={52} color={colors.marker} weight={700} spacing={-1} opacity={uk * on(f, within('But the last question'))}>Same last question</Label>
			{/* The top of the sum: what everybody looks at. */}
			{items.map((it, i) => {
				const drop = physical(f, fps, it.at - 8);
				return (
					<div key={it.name} style={{position: 'absolute', left: 230 + i * 500, top: 120 - 260 * (1 - drop), width: 460, height: 130, transform: `rotate(${(i - 1) * -1.2}deg)`, background: `linear-gradient(180deg, #FFFFFF, ${colors.paper})`, boxShadow: '0 24px 40px rgba(0,0,0,0.5)', opacity: Math.min(1, drop * 2), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fontStacks.mono, fontWeight: 700, fontSize: 54, letterSpacing: -1, color: colors.ink}}>
						{it.name}
					</div>
				);
			})}
			<Label x={960} y={140} size={76} color={colors.sub} align="center" weight={700} opacity={on(f, how) * (1 - on(f, (items[0]?.at ?? 0) - 24))}>THE TOTAL</Label>
			<div style={{position: 'absolute', left: 960 - 760 * line, top: 306, width: 1520 * line, height: 12, background: f >= bottom ? colors.marker : colors.text}} />
			<Label x={960} y={346} size={62} color={f >= bottom ? colors.marker : colors.text} align="center" weight={700} opacity={on(f, by) * dim * (1 - on(f, both - 10))}>{f >= equal && f < everybody - 20 ? 'SPLIT EQUALLY?' : 'HOW MANY HOMES?'}</Label>
			<Label x={960} y={340} size={92} color={colors.marker} align="center" weight={700} spacing={-1} opacity={on(f, bill)}>= YOUR BILL</Label>
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 170, background: `linear-gradient(0deg, ${colors.bg} 30%, transparent)`}} />
			<Tag x={96} y={946}>ILLUSTRATION</Tag>
		</Table>
	);
};

const NextBill: React.FC = () => {
	const f = useCurrentFrame();
	const at = (p: string): number => within(p) - NEXT;
	const push = tween(f, 0, OUTRO - NEXT, 0, 1, ease.drift);
	const out = tween(f, OUTRO - NEXT - 16, OUTRO - NEXT, 1, 0);
	return (
		<Table>
			<div style={{position: 'absolute', left: 420, top: 150, opacity: out, transform: `perspective(1600px) rotateX(${12 - 8 * push}deg) rotateZ(${-2.4 + 1.6 * push}deg) scale(${1 + 0.1 * push})`, transformOrigin: '50% 60%'}}>
				<Bill
					title="ELECTRIC BILL"
					width={1000}
					size={50}
					pullBy={130}
					lines={[
						{item: 'POWER YOU USED', at: at('a bill you get') - 6},
						{item: 'DELIVERY', at: at('every month') - 10},
						{item: 'NOT FOR POWER YOU USED', at: at('And a charge') - 30, pull: at("that isn't for the power")},
					]}
					total={{item: 'DUE THIS MONTH', at: at('every month') + 10}}
				/>
			</div>
			<Label x={96} y={70} size={44} color={colors.marker} weight={700} opacity={on(f, 0) * out}>NEXT TIME</Label>
			<Tag x={96} y={930} opacity={out}>ILLUSTRATION</Tag>
		</Table>
	);
};

/** Ten seconds, with the right side left clear for YouTube's end-screen links. */
const Outro: React.FC = () => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = tween(f, 0, 600, 0, 1, ease.drift);
	return (
		<Table light={{x: 0.3 + 0.15 * t, y: 0.45}}>
			<div style={{position: 'absolute', left: 110, top: 90, transform: `scale(${1 + 0.12 * t})`, transformOrigin: '10% 40%'}}>
				<Mark size={600} print={physical(f, fps, 4)} pull={physical(f, fps, 46)} />
			</div>
			<Label x={130} y={690} size={84} color={colors.text} weight={900} font="display" spacing={-1} opacity={on(f, 40)}>{channel.name}</Label>
			<Label x={134} y={800} size={44} color={colors.marker} opacity={on(f, 60)}>{channel.tagline}</Label>
		</Table>
	);
};

export const Closing: React.FC = () => (
	<>
		<Sequence durationInFrames={UK - START}>
			<Search />
		</Sequence>
		<Sequence from={UK - START} durationInFrames={NEXT - UK}>
			<HomesSum />
		</Sequence>
		<Sequence from={NEXT - START} durationInFrames={OUTRO - NEXT}>
			<NextBill />
		</Sequence>
		<Sequence from={OUTRO - START}>
			<Outro />
		</Sequence>
	</>
);
