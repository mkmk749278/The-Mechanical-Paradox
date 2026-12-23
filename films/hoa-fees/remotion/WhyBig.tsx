import React from 'react';
import {Sequence, useCurrentFrame} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {Label, on, Tag} from '../../../lib/remotion/kit';
import {ease, tween} from '../../../lib/remotion/motion';
import {Table} from '../../../lib/remotion/Table';
import {cues} from './cues';
import {Neighborhood} from './Neighborhood';
import {PAGES} from './pages';
import {centre, PageShot, Under} from './PageShot';

// The other side in full, on its own page (C26, C29, C39), then where the first budget went (C34, C27), then what the owners
// say (C32). Every line carries its speaker. No person is named, and no lot is singled out as behind on its fees.

const START = cues.sentence('But why is the total so big').from;
const MONEY = cues.sentence('So there were lawyers to pay').from;
const OWNERS = cues.sentence('Some owners point to something else').from;
const END = cues.sentence("You'd think your rules would have a limit").from;
export const WHY_BIG_FRAMES = END - START;
const within = (phrase: string): number => cues.within(phrase, START, END).start;

const Statement: React.FC = () => {
	const f = useCurrentFrame();
	const at = (p: string): number => within(p) - START;
	const b = PAGES.statement.box;
	const c = {
		sued: at('more than twenty owners sued'),
		start: at("didn't start that fight"),
		reports: at('Reports say the owners sued'),
		jury: at('none of their claims'),
		dropped: at('They were dropped'),
		claims: at('Then two board members'),
		verdict: at('and a jury, it says'),
		trial: at('Another trial is set'),
	};
	const line = (boxes: Parameters<typeof centre>[0], when: number, zoom = 0.98) => ({at: when, x: 912, y: centre(boxes).y + 60, zoom});
	const out = on(f, c.jury - 16);
	return (
		<PageShot
			page={PAGES.statement}
			length={MONEY - START}
			source="Statement: magnoliacovehoa.com, read 23 DEC 2026"
			stops={[{at: 0, x: 912, y: 420, zoom: 0.8}, line(b.sued, c.sued), line(b.noJury, c.jury), line(b.verdict, c.claims), line(b.trial, c.trial)]}
			says={[
				{at: at('The board has explained'), boxes: b.head, quiet: c.sued},
				{at: c.sued, boxes: b.sued, quiet: c.jury},
				{at: c.start, boxes: b.notStart, quiet: c.jury},
				{at: c.jury, boxes: b.noJury, quiet: c.claims},
				{at: c.dropped, over: 80, boxes: b.dropped, quiet: c.claims},
				{at: c.claims, over: 60, boxes: b.claims, quiet: c.verdict},
				{at: c.verdict, over: 150, boxes: b.verdict, quiet: c.trial},
				{at: c.trial, over: 160, boxes: b.trial},
			]}
		>
			<Under main="THE ASSOCIATION'S ACCOUNT" sub="Its own public statement" o={on(f, c.sued) * (1 - on(f, c.reports - 16))} color={colors.text} />
			<Under main="WHY OWNERS SUED, REPORTS SAY" sub="Promises not kept · not told enough about the money (Realtor.com)" o={on(f, c.reports) * (1 - out)} />
			<Under main="THE ASSOCIATION'S ACCOUNT" sub="Two board members brought the defamation claims (Realtor.com)" o={on(f, c.claims) * (1 - on(f, c.trial - 16))} color={colors.text} />
			<Under main="THE ASSOCIATION'S ACCOUNT" sub="A second trial, only about some of the damages" o={on(f, c.trial)} color={colors.text} />
		</PageShot>
	);
};

const TOTAL = 2070000;
const PARTS = [
	{name: 'LAWYERS', usd: 1100000, color: colors.charge},
	{name: 'EVERYTHING ELSE', usd: TOTAL - 1100000 - 191500, color: colors.sub},
	{name: 'LANDSCAPING', usd: 191500, color: colors.keep},
] as const;

/** The first budget as one strip of paper, cut to scale into its shares. */
const Money: React.FC = () => {
	const f = useCurrentFrame() + MONEY;
	const law = within('over half of the money');
	const grass = within('For the landscaping');
	const tenth = within('Less than a tenth');
	const behind = within('most lots are behind');
	const carry = within('so the owners who do pay');
	const cut = tween(f, law, law + 40, 0, 1, ease.camera);
	const cut2 = tween(f, grass, grass + 30, 0, 1, ease.camera);
	const slow = tween(f, MONEY, OWNERS, 0, 1);
	const W = 1660;
	const px = (usd: number): number => (usd / TOTAL) * W;
	const x0 = 110;
	const later = on(f, behind - 10);
	return (
		<Table light={{x: 0.36 + 0.35 * cut2, y: 0.42}}>
			<Label x={x0} y={96} size={40} color={colors.sub}>THE FIRST BUDGET</Label>
			<Label x={x0} y={142} size={104} color={colors.text} weight={700} spacing={-3}>$2,070,000</Label>
			<div style={{position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, transform: `scale(${1 + 0.035 * slow})`, transformOrigin: '30% 45%'}}>
				{PARTS.map((p, i) => {
					const before = PARTS.slice(0, i).reduce((s, q) => s + q.usd, 0);
					const gap = i === 0 ? -14 * cut : i === 2 ? 22 * cut2 + 14 * cut : 14 * cut;
					const lit = i === 0 ? cut : i === 2 ? cut2 : 0;
					const lift = i === 0 ? 26 * cut * (1 - cut2) : i === 2 ? 26 * cut2 : 0;
					return (
						<div key={p.name} style={{position: 'absolute', left: x0 + px(before) + gap, top: 330 - lift, width: px(p.usd), height: 250, background: `linear-gradient(180deg, #FFFFFF, ${colors.paper})`, boxShadow: `0 ${24 + lift}px ${40 + lift}px rgba(0,0,0,0.45)`, overflow: 'hidden'}}>
							<div style={{position: 'absolute', left: 0, bottom: 0, width: '100%', height: `${100 * lit}%`, background: p.color}} />
							{[0.24, 0.48, 0.72].map((y) => <div key={y} style={{position: 'absolute', left: 24, right: 24, top: `${y * 100}%`, height: 4, background: colors.rule, opacity: 1 - lit}} />)}
						</div>
					);
				})}
				<Label x={x0 + 24} y={400} size={92} color={colors.ink} weight={700} spacing={-2} opacity={cut}>OVER HALF</Label>
				<Label x={x0} y={612} size={48} color={colors.text} weight={700} opacity={cut}>LAWYERS</Label>
				<Label x={x0 + W + 36} y={612} size={48} color={colors.text} weight={700} align="right" opacity={on(f, grass)}>LANDSCAPING</Label>
				<Label x={x0 + W + 36} y={672} size={40} color={colors.keep} weight={700} align="right" opacity={on(f, tenth)}>LESS THAN A TENTH</Label>
			</div>
			<Label x={x0} y={770} size={36} color={colors.sub} opacity={later}>THE ASSOCIATION ALSO SAYS</Label>
			<Label x={x0} y={816} size={52} color={colors.marker} weight={700} spacing={-0.5} opacity={later}>Most lots are behind on their fees</Label>
			<Label x={x0} y={886} size={40} color={colors.text} opacity={on(f, carry)}>so the owners who do pay carry the cost</Label>
			<Label x={1824} y={984} size={28} color={colors.sub} align="right" spacing={0}>Budget: Realtor.com, OCT 2026 · shares to scale</Label>
		</Table>
	);
};

const Owners: React.FC = () => {
	const f = useCurrentFrame() + OWNERS;
	const t = tween(f, OWNERS, END, 0, 1);
	const lines = [
		{at: within('the developer runs the board'), text: 'The developer runs the board'},
		{at: within("they can't afford the fee"), text: "They can't afford the fee"},
		{at: within("they can't sell either"), text: "They can't sell, with a fee like that"},
	];
	return (
		<Table>
			<Neighborhood
				view={{yaw: -0.5 + 0.35 * t, dist: 25 - 4 * t, tilt: 0.42, x: 4, z: -6, shiftX: -260, shiftY: -40}}
				photo={0.16}
				day={0.05}
				look={(p) => ({rise: 1, light: p.lot.g === 'o' ? 1 : 0.06, pay: 0})}
			/>
			<div style={{position: 'absolute', inset: 0, background: `linear-gradient(90deg, ${colors.bg} 0%, ${colors.bg}D9 34%, ${colors.bg}00 66%)`}} />
			<Label x={96} y={200} size={40} color={colors.sub} opacity={on(f, OWNERS + 6)}>SOME OWNERS TOLD WSOC-TV</Label>
			{lines.map((l, i) => (
				<div key={l.text} style={{position: 'absolute', left: 0, top: 0, width: '100%', transform: `translateX(${(1 - on(f, l.at, 24)) * -60}px)`}}>
					<div style={{position: 'absolute', left: 96, top: 300 + i * 130, width: 10, height: 76, background: colors.marker, opacity: on(f, l.at)}} />
					<Label x={130} y={306 + i * 130} size={52} color={colors.text} weight={700} spacing={-0.5} opacity={on(f, l.at)}>{l.text}</Label>
				</div>
			))}
			<Tag x={96} y={890}>ILLUSTRATION</Tag>
			<Label x={1824} y={984} size={28} color={colors.sub} align="right" spacing={0}>Source: WSOC-TV, 27 OCT 2026</Label>
		</Table>
	);
};

export const WhyBig: React.FC = () => (
	<>
		<Sequence durationInFrames={MONEY - START}>
			<Statement />
		</Sequence>
		<Sequence from={MONEY - START} durationInFrames={OWNERS - MONEY}>
			<Money />
		</Sequence>
		<Sequence from={OWNERS - START}>
			<Owners />
		</Sequence>
	</>
);
