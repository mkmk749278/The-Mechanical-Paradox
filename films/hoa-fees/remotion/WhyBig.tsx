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
import {Desk3D} from './Paper3D';
import {Chair} from './States';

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
		jury: at('none of their claims'),
		dropped: at('They were dropped'),
	};
	const line = (boxes: Parameters<typeof centre>[0], when: number, zoom = 0.93) => ({at: when, x: 912, y: centre(boxes).y + 60, zoom});
	return (
		<PageShot
			page={PAGES.statement}
			length={CLAIMS - START}
			source="Statement: magnoliacovehoa.com, read 23 DEC 2026"
			stops={[{at: 0, x: 912, y: 420, zoom: 0.76}, line(b.sued, c.sued), line(b.dropped, c.jury)]}
			says={[
				{at: at('The board has explained'), boxes: b.head, quiet: c.sued},
				{at: c.sued, boxes: b.sued, quiet: c.jury},
				{at: c.start, boxes: b.notStart, quiet: c.jury},
				{at: c.jury, boxes: b.noJury},
				{at: c.dropped, over: 80, boxes: b.dropped, },
			]}
		>
			<Under main="THE ASSOCIATION'S ACCOUNT" sub="Its own public statement" o={on(f, c.sued)} color={colors.text} />
		</PageShot>
	);
};

const REPORTS = cues.sentence('Reports say the owners sued').from;
const NO_JURY = cues.sentence('The association says none').from;
const DROPPED = cues.sentence('They were dropped').from;
const CLAIMS = cues.sentence('Then two board members').from;
const TRIAL = cues.sentence('Another trial is set').from;

/** Back to the page for the trial still to come: the counterclaims and the verdict stay marked above it. */
const Trial: React.FC = () => {
	const b = PAGES.statement.box;
	const y = centre(b.trial).y;
	return (
		<PageShot
			page={PAGES.statement}
			length={MONEY - TRIAL}
			source="Statement: magnoliacovehoa.com, read 23 DEC 2026"
			stops={[{at: 0, x: 912, y: y + 10, zoom: 0.9}, {at: 40, x: 912, y: y + 60, zoom: 0.95}]}
			says={[{at: -60, over: 1, boxes: b.claims, quiet: -30}, {at: -60, over: 1, boxes: b.verdict, quiet: -30}, {at: 8, over: 160, boxes: b.trial}]}
		>
			<Under main="THE ASSOCIATION'S ACCOUNT" sub="A second trial, only about some of the damages" o={1} color={colors.text} />
		</PageShot>
	);
};

/** Why the owners say they went to court, over their own homes. */
const Reports: React.FC = () => {
	const f = useCurrentFrame() + REPORTS;
	const t = tween(f, REPORTS, NO_JURY, 0, 1, ease.drift);
	return (
		<Table>
			<Neighborhood
				view={{yaw: 0.9 - 0.4 * t, dist: 27 - 6 * t, tilt: 0.4, x: 4, z: -5, shiftX: 0, shiftY: 130}}
				photo={0.16}
				day={0.1}
				look={(p) => ({rise: 1, light: p.lot.g === 'o' ? on(f, REPORTS + p.order * 60) : 0.06, pay: 0})}
			/>
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 440, background: `linear-gradient(0deg, ${colors.bg} 48%, transparent)`}} />
			<Label x={96} y={724} size={40} color={colors.sub}>WHY OWNERS SUED, REPORTS SAY</Label>
			<Label x={96} y={784} size={56} color={colors.marker} weight={700} spacing={-0.5} opacity={on(f, within('over promises'))}>Promises not kept</Label>
			<Label x={96} y={858} size={56} color={colors.marker} weight={700} spacing={-0.5} opacity={on(f, within('and not being told'))}>Not told enough about the money</Label>
			<Tag x={96} y={960}>ILLUSTRATION</Tag>
			<Label x={1824} y={984} size={32} color={colors.sub} align="right" spacing={0}>Source: Realtor.com, OCT 2026</Label>
		</Table>
	);
};

/** Twelve seats: empty for the claims that never got there, filled for the ones that did. No person is shown. */
const Jury: React.FC<{from: number; to: number; filled: boolean; children: React.ReactNode}> = ({from, to, filled, children}) => {
	const f = useCurrentFrame() + from;
	const t = tween(f, from, to, 0, 1, ease.drift);
	const sit = filled ? within('and a jury, it says') : Infinity;
	return (
		<Table light={{x: 0.5, y: 0.4}}>
			<Desk3D shot={{from: [(filled ? -3.4 : 3.2) * (1 - 0.7 * t), 2.9 - 0.4 * t, 7.4 - 1.3 * t], to: [0, 0.35, 0]}}>
				{Array.from({length: 12}, (_, i) => {
					const back = i > 5;
					return (
						<group key={i} position={[0, back ? 0.45 : 0, 0]}>
							<Chair sign={colors.keep} x={((i % 6) - 2.5) * 0.86} z={back ? -0.75 : 0.45} turn={Math.PI} paddle={0} ghost={f >= sit + i * 4 ? 1 : 0} />
						</group>
					);
				})}
				<mesh position={[0, 0.2, -0.75]} receiveShadow castShadow>
					<boxGeometry args={[5.6, 0.45, 1.1]} />
					<meshStandardMaterial color="#4A3B2E" roughness={0.8} />
				</mesh>
				<mesh position={[0, 0.3, 1.25]} castShadow receiveShadow>
					<boxGeometry args={[5.8, 0.62, 0.12]} />
					<meshStandardMaterial color="#6B533E" roughness={0.7} />
				</mesh>
			</Desk3D>
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 380, background: `linear-gradient(0deg, ${colors.bg} 50%, transparent)`}} />
			<Label x={960} y={84} size={48} color={colors.sub} align="center">{filled ? 'A JURY BOX' : 'A JURY BOX, EMPTY'}</Label>
			{children}
			<Tag x={1824} y={900} align="right">ILLUSTRATION</Tag>
			<Label x={1824} y={984} size={32} color={colors.sub} align="right" spacing={0}>{filled ? "Association's statement · Realtor.com, OCT 2026" : "Association's statement, read 23 DEC 2026"}</Label>
		</Table>
	);
};

const NoJury: React.FC = () => {
	return (
		<Jury from={NO_JURY} to={DROPPED} filled={false}>
			<Under main="THE ASSOCIATION'S ACCOUNT" sub="None of the owners' claims reached a jury" o={1} color={colors.text} />
		</Jury>
	);
};

const Verdict: React.FC = () => {
	const f = useCurrentFrame() + CLAIMS;
	const jury = within('and a jury, it says');
	return (
		<Jury from={CLAIMS} to={TRIAL} filled>
			<Under main="TWO BOARD MEMBERS FILED CLAIMS" sub="For defamation, Realtor.com reported" o={on(f, CLAIMS + 6) * (1 - on(f, jury - 14))} color={colors.text} />
			<Under main="THE ASSOCIATION'S ACCOUNT" sub="A jury found against some of those owners, for defamation" o={on(f, jury)} color={colors.text} />
		</Jury>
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
	const slow = tween(f, MONEY, behind, 0, 1, ease.drift);
	const W = 1560;
	const px = (usd: number): number => (usd / TOTAL) * W;
	const x0 = 110;
	const later = on(f, behind - 10);
	return (
		<Table light={{x: 0.36 + 0.35 * cut2, y: 0.42}}>
			<Label x={x0} y={96} size={40} color={colors.sub}>THE FIRST BUDGET</Label>
			<Label x={x0} y={142} size={104} color={colors.text} weight={700} spacing={-3}>$2,070,000</Label>
			<div style={{position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, transform: `scale(${1 + 0.1 * slow})`, transformOrigin: '8% 45%'}}>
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
			{/* Ten stand-in homes, not a count: most stop paying, and the same bill lands on the rest. */}
			<div style={{position: 'absolute', inset: 0, background: colors.bg, opacity: later}} />
			<Label x={x0} y={110} size={42} color={colors.sub} opacity={later}>THE ASSOCIATION SAYS</Label>
			<Label x={x0} y={168} size={64} color={colors.marker} weight={700} spacing={-1} opacity={later}>Most lots are behind on their fees</Label>
			<div style={{position: 'absolute', inset: 0, opacity: later, transform: `scale(${1 + 0.07 * tween(f, behind, OWNERS, 0, 1, ease.drift)})`, transformOrigin: '50% 80%'}}>
				{Array.from({length: 10}, (_, i) => {
					const pays = i % 3 === 1;
					const late = pays ? 0 : on(f, behind + 14 + i * 6, 14);
					const load = tween(f, carry - 10, carry + 50, 0, 1, ease.camera);
					const block = pays ? 70 + 163 * load : 70 * (1 - load);
					return (
						<React.Fragment key={i}>
							<div style={{position: 'absolute', left: 130 + i * 168, top: 760 - block, width: 130, height: block, background: colors.marker, opacity: pays ? 1 : 1 - 0.6 * late}} />
							<div style={{position: 'absolute', left: 130 + i * 168, top: 768, width: 130, height: 120, background: pays ? colors.text : colors.sub, opacity: 1 - 0.65 * late, clipPath: 'polygon(50% 0, 100% 40%, 100% 100%, 0 100%, 0 40%)'}} />
						</React.Fragment>
					);
				})}
			</div>
			<Label x={x0} y={256} size={48} color={colors.text} opacity={on(f, carry) * later}>so the owners who do pay carry the cost</Label>
			<Tag x={96} y={930} opacity={later}>ILLUSTRATION</Tag>
			<Label x={1824} y={984} size={32} color={colors.sub} align="right" spacing={0}>{later > 0.5 ? "Association's statement, read 23 DEC 2026" : 'Budget: Realtor.com, OCT 2026 · shares to scale'}</Label>
		</Table>
	);
};

const Owners: React.FC = () => {
	const f = useCurrentFrame() + OWNERS;
	const t = tween(f, OWNERS, END, 0, 1, ease.drift);
	const lines = [
		{at: within('the developer runs the board'), text: 'The developer runs the board'},
		{at: within("they can't afford the fee"), text: "They can't afford the fee"},
		{at: within("they can't sell either"), text: "They can't sell, with a fee like that"},
	];
	return (
		<Table>
			<Neighborhood
				view={{yaw: -0.5 + 0.35 * t, dist: 25 - 4 * t, tilt: 0.42, x: 4, z: -6, shiftX: -570, shiftY: -40}}
				photo={0.16}
				day={0.05}
				look={(p) => ({rise: 1, light: p.lot.g === 'o' ? 1 : 0.06, pay: 0})}
			/>
			<div style={{position: 'absolute', inset: 0, background: `linear-gradient(90deg, ${colors.bg} 0%, ${colors.bg}F2 44%, ${colors.bg}00 74%)`}} />
			<Label x={96} y={200} size={40} color={colors.sub} opacity={on(f, OWNERS + 6)}>SOME OWNERS TOLD WSOC-TV</Label>
			{lines.map((l, i) => (
				<div key={l.text} style={{position: 'absolute', left: 0, top: 0, width: '100%', transform: `translateX(${(1 - on(f, l.at, 24)) * -60}px)`}}>
					<div style={{position: 'absolute', left: 96, top: 300 + i * 130, width: 10, height: 76, background: colors.marker, opacity: on(f, l.at)}} />
					<Label x={130} y={306 + i * 130} size={52} color={colors.text} weight={700} spacing={-0.5} opacity={on(f, l.at)}>{l.text}</Label>
				</div>
			))}
			<Tag x={96} y={890}>ILLUSTRATION</Tag>
			<Label x={1824} y={984} size={32} color={colors.sub} align="right" spacing={0}>Source: WSOC-TV, 27 OCT 2026</Label>
		</Table>
	);
};

export const WhyBig: React.FC = () => (
	<>
		<Sequence durationInFrames={CLAIMS - START}>
			<Statement />
		</Sequence>
		{([[REPORTS, NO_JURY, Reports], [NO_JURY, DROPPED, NoJury], [CLAIMS, TRIAL, Verdict], [TRIAL, MONEY, Trial]] as const).map(([from, to, Part]) => (
			<Sequence key={from} from={from - START} durationInFrames={to - from}>
				<Part />
			</Sequence>
		))}
		<Sequence from={MONEY - START} durationInFrames={OWNERS - MONEY}>
			<Money />
		</Sequence>
		<Sequence from={OWNERS - START}>
			<Owners />
		</Sequence>
	</>
);
