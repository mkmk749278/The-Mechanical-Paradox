import React, {useMemo} from 'react';
import {random, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {Label, on, Tag} from '../../../lib/remotion/kit';
import {ease, physical, tween} from '../../../lib/remotion/motion';
import {Table} from '../../../lib/remotion/Table';
import {cues} from './cues';
import {Neighborhood} from './Neighborhood';
import {PAGES} from './pages';
import {centre, PageShot, Under} from './PageShot';
import {Desk3D} from './Paper3D';
import {RecordPage} from './RecordPage';

// The budget vote and the empty chair (C13), then the exemption in fairness (C23, C22, C37), the limits elsewhere (C14, C38)
// and the association's last word (C28). Each state is named on screen.

const START = cues.sentence('Okay').from;
const LAW = cues.sentence("Under this state's law").from;
const ROOM = cues.sentence('Not just the people in the room').from;
const NEW = cues.sentence('So is that exemption always').from;
const FL = cues.sentence('Florida has it written').from;
const FL_IF = cues.sentence('There, a developer can skip').from;
const HERE = cues.sentence('Here, the rules say').from;
const CA = cues.sentence('And in California').from;
const CA_PAYS = cues.sentence('With a few exceptions').from;
const AZ = cues.sentence('And your state').from;
const CA_CAP = cues.sentence('California has a limit').from;
const LAST = cues.sentence("And the association says this isn't forever").from;
const END = cues.sentence('So before you sign for a house').from;
export const STATES_FRAMES = END - START;
const within = (phrase: string): number => cues.within(phrase, START, END).start;

export const Chair: React.FC<{x: number; z: number; paddle: number; ghost: number; turn: number; sign: string}> = ({x, z, paddle, ghost, turn, sign}) => {
	const c = paddle > 0.01 ? '#C9A27A' : ghost > 0.01 ? colors.marker : '#7E6A55';
	const mat = <meshStandardMaterial color={c} roughness={0.7} />;
	return (
		<group position={[x, 0, z]} rotation={[0, turn, 0]}>
			<mesh position={[0, 0.5, 0]} castShadow>
				<boxGeometry args={[0.56, 0.07, 0.54]} />
				{mat}
			</mesh>
			<mesh position={[0, 0.88, 0.25]} castShadow>
				<boxGeometry args={[0.56, 0.6, 0.06]} />
				{mat}
			</mesh>
			{[-0.23, 0.23].flatMap((a) => [-0.22, 0.22].map((b) => (
				<mesh key={`${a}${b}`} position={[a, 0.24, b]} castShadow>
					<boxGeometry args={[0.05, 0.5, 0.05]} />
					{mat}
				</mesh>
			)))}
			{paddle > 0.01 ? (
				<group position={[0.1, 0.55 + 0.95 * paddle, -0.05]}>
					<mesh castShadow>
						<boxGeometry args={[0.5, 0.36, 0.04]} />
						<meshStandardMaterial color={sign} roughness={0.6} />
					</mesh>
					<mesh position={[0, -0.42, 0]} castShadow>
						<boxGeometry args={[0.05, 0.5, 0.04]} />
						<meshStandardMaterial color={colors.paper} />
					</mesh>
				</group>
			) : null}
		</group>
	);
};

/** A meeting: some neighbours raise a NO, most chairs are empty. The numbers are not this neighbourhood's. */
const Hall: React.FC<{from: number; to: number; mode: 'no' | 'empty' | 'yes'; children: React.ReactNode}> = ({from, to, mode, children}) => {
	const late = mode === 'empty';
	const f = useCurrentFrame() + from;
	const {fps} = useVideoConfig();
	const seats = useMemo(() => Array.from({length: 48}, (_, i) => ({i, x: ((i % 8) - 3.5) * 1.02 + (i % 8 > 3 ? 0.5 : -0.5), z: (Math.floor(i / 8) - 2.5) * 1.25, here: random(`seat-${i}`) < (mode === 'yes' ? 0.62 : 0.3)})), [mode]);
	const no = mode === 'yes' ? within('with an easier vote') : within('you all vote it down');
	const empty = within('your empty chair');
	const t = tween(f, from, to, 0, 1, ease.drift);
	return (
		<Table light={{x: 0.5, y: 0.5}}>
			<Desk3D shot={late ? {from: [-2.8 + 1.4 * t, 5.4 - 1.6 * t, 8.6 - 1.4 * t], to: [0, 0.4, 0.2]} : {from: [3.4 - 1.4 * t, 4.6, 8.4 - 0.8 * t], to: [0, 0.4, 0]}}>
				{seats.map((s) => (
					<Chair key={s.i} sign={mode === 'yes' ? colors.keep : colors.charge} x={s.x} z={s.z} turn={(random(`turn-${s.i}`) - 0.5) * 0.18} paddle={s.here ? (late ? 1 : physical(f, fps, no + random(`up-${s.i}`) * 24)) : 0} ghost={late && !s.here && f >= empty + random(`gh-${s.i}`) * 30 ? 1 : 0} />
				))}
			</Desk3D>
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 380, background: `linear-gradient(0deg, ${colors.bg} 40%, transparent)`}} />
			{children}
			<Tag x={1824} y={900} align="right">ILLUSTRATION</Tag>
		</Table>
	);
};

const Vote: React.FC = () => {
	const f = useCurrentFrame() + START;
	return (
		<Hall from={START} to={LAW} mode="no">
			<Under main="VOTE IT DOWN?" o={on(f, within('you all vote it down'))} color={colors.text} />
		</Hall>
	);
};
const Empty: React.FC = () => {
	const f = useCurrentFrame() + ROOM;
	return (
		<Hall from={ROOM} to={NEW} mode="empty">
			<Under main="AN EMPTY CHAIR HELPS THE BUDGET PASS" sub="Red = votes against it" o={on(f, within('your empty chair'))} />
		</Hall>
	);
};

const NcLaw: React.FC = () => {
	const f = useCurrentFrame();
	const at = (p: string): number => within(p) - LAW;
	const b = PAGES.nc.box;
	const pass = at('It passes unless');
	const y = centre(b.ratified).y;
	return (
		<PageShot page={PAGES.nc} length={ROOM - LAW} source="N.C. Gen. Stat. 47F-3-103(c), ncleg.gov" stops={[{at: 0, x: 840, y: 480, zoom: 0.9}, {at: at("a budget doesn't need"), x: 840, y: y + 20, zoom: 0.98}]} says={[{at: 10, boxes: b.number, quiet: pass}, {at: pass, over: 130, boxes: b.ratified}, {at: at('reject it'), over: 24, boxes: b.rejects}]}>
			<Under main="NO 'YES' NEEDED" sub="North Carolina, planned communities" o={on(f, at("doesn't need a yes"))} />
		</PageShot>
	);
};

const Built: React.FC = () => {
	const f = useCurrentFrame() + NEW;
	const {fps} = useVideoConfig();
	const build = within('somebody has to build it');
	const t = tween(f, NEW, FL, 0, 1, ease.drift);
	return (
		<Table>
			<Neighborhood
				view={{yaw: -0.4 + 0.5 * t, dist: 40 - 6 * t, tilt: 0.72, shiftX: 0, shiftY: 40}}
				photo={0.4}
				day={0.8}
				look={(p) => ({rise: physical(f, fps, build + p.order * 90 + random(`new-${p.lot.n}`) * 14), light: 0.35 + 0.65 * on(f, build + 120 + p.order * 60, 20), pay: 0})}
			/>
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 380, background: `linear-gradient(0deg, ${colors.bg} 40%, transparent)`}} />
			<Under main="ALWAYS A BAD SIGN?" o={on(f, NEW + 20) * (1 - on(f, within('No, and you should') - 4))} color={colors.text} />
			<Under main="NO" sub="Someone has to build it before anyone can share the cost" o={on(f, within('No, and you should'))} color={colors.keep} />
			<Tag x={1824} y={900} align="right">EXAMPLE NEIGHBORHOOD · ILLUSTRATION</Tag>
		</Table>
	);
};

const Florida: React.FC = () => {
	const f = useCurrentFrame();
	const at = (p: string): number => within(p) - FL;
	const b = PAGES.fl.box;
	const mid = {x: 912, y: centre([...b.excused, ...b.obligated]).y + 30};
	const string = at('look at the string');
	return (
		<PageShot page={PAGES.fl} length={FL_IF - FL} source="Florida Statutes 720.308 (2026), flsenate.gov" stops={[{at: 0, ...mid, zoom: 0.82}, {at: 40, ...mid, zoom: 0.98}]} says={[{at: at('written into state law'), over: 50, boxes: b.excused, quiet: string}, {at: string, over: 80, boxes: b.obligated}]}>
			<Under main="FLORIDA" sub="A developer can skip its share" o={on(f, 8)} color={colors.text} />
		</PageShot>
	);
};

/** The trade in Florida's law on the same model: the developer's lots go dark, then light up once it promises to cover the gap. */
const FloridaPromise: React.FC = () => {
	const f = useCurrentFrame() + FL_IF;
	const skip = within('skip its share');
	const promise = within('it has promised to cover');
	const t = tween(f, FL_IF, HERE, 0, 1, ease.drift);
	return (
		<Table>
			<Neighborhood
				view={{yaw: 0.1 - 0.5 * t, dist: 42 - 8 * t, tilt: 0.66, shiftX: 0, shiftY: 60}}
				photo={0}
				day={0.6}
				look={(p) => {
					const dev = p.lot.g === 'd';
					const covers = on(f, promise + p.order * 60);
					return {rise: dev ? 0 : 1, light: dev ? 1 - on(f, skip + p.order * 30) * (1 - covers) : 1, pay: dev ? 0 : 0.9};
				}}
			/>
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 380, background: `linear-gradient(0deg, ${colors.bg} 40%, transparent)`}} />
			<Under main="FLORIDA" sub="A developer can skip its share" o={1 - on(f, promise - 14)} color={colors.text} />
			<Under main="FLORIDA: ONLY IF IT PROMISES" sub="to cover whatever the budget comes up short" o={on(f, promise)} />
			<Tag x={1824} y={760} align="right">EXAMPLE NEIGHBORHOOD · ILLUSTRATION</Tag>
			<Label x={1824} y={984} size={32} color={colors.sub} align="right" spacing={0}>Florida Statutes 720.308 (2026), flsenate.gov</Label>
		</Table>
	);
};

const Here: React.FC = () => {
	const f = useCurrentFrame();
	const at = (p: string): number => within(p) - HERE;
	const not = at("But it doesn't have to");
	return (
		<RecordPage page="22" book="358" length={CA - HERE} path={[{at: 0, x: 850, y: 960, zoom: 0.96}, {at: 30, x: 850, y: 1010, zoom: 1.2}]} marks={[{at: at('the developer may cover'), over: 30, quiet: not, box: [354, 976, 192, 30]}, {at: at('the developer may cover') + 30, over: 40, quiet: not, box: [753, 1052, 184, 30]}, {at: not, over: 30, box: [558, 976, 332, 30]}]}>
			<Under main="HERE: 'MAY'" sub="Magnolia Cove's own rules" o={on(f, at('may cover')) * (1 - on(f, not - 12))} color={colors.text} />
			<Under main="HERE: MAY, BUT DOESN'T HAVE TO" sub="Magnolia Cove's own rules" o={on(f, not)} />
		</RecordPage>
	);
};

const California: React.FC = () => {
	const f = useCurrentFrame();
	const at = (p: string): number => within(p) - CA;
	const b = PAGES.ca.box;
	const own = at('count the developer');
	const y = centre(b.owner).y + 90;
	return (
		<PageShot page={PAGES.ca} length={CA_PAYS - CA} source="Cal. Code Regs. tit. 10, 2792.16(c)" stops={[{at: 0, x: 912, y: 560, zoom: 0.84}, {at: own, x: 912, y, zoom: 1}]} says={[{at: own, over: 130, boxes: b.owner}]}>
			<Under main="CALIFORNIA: THE DEVELOPER PAYS TOO" sub="New developments, on the lots it still holds · exceptions apply" o={on(f, own)} />
		</PageShot>
	);
};

const CaliforniaPays: React.FC = () => {
	const f = useCurrentFrame() + CA_PAYS;
	const holds = within('it pays on the lots');
	const you = within('just like you pay');
	const t = tween(f, CA_PAYS, AZ, 0, 1, ease.drift);
	return (
		<Table>
			<Neighborhood
				view={{yaw: 0.5 - 0.5 * t, dist: 42 - 6 * t, tilt: 0.62, shiftX: 0, shiftY: 60}}
				photo={0}
				day={0.6}
				look={(p) => {
					const dev = p.lot.g === 'd';
					const pays = dev ? on(f, holds + p.order * 36) : on(f, you + p.order * 20);
					return {rise: dev ? 0 : 1, light: 0.4 + 0.6 * pays, pay: pays};
				}}
			/>
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 380, background: `linear-gradient(0deg, ${colors.bg} 40%, transparent)`}} />
			<Under main="CALIFORNIA: THE DEVELOPER PAYS TOO" sub="New developments, on lots it still holds · exceptions apply" o={on(f, holds)} />
			<Tag x={1824} y={760} align="right">EXAMPLE NEIGHBORHOOD · ILLUSTRATION</Tag>
			<Label x={1824} y={984} size={32} color={colors.sub} align="right" spacing={0}>Cal. Code Regs. tit. 10, 2792.16(c)</Label>
		</Table>
	);
};

const CaliforniaCap: React.FC = () => {
	const f = useCurrentFrame() + CA_CAP;
	const yours = within('Yours may be different');
	return (
		<Hall from={CA_CAP} to={LAST} mode="yes">
			<Under main="CALIFORNIA: OVER 20%, ALSO A VOTE" sub="Most of those voting, if enough owners take part" o={on(f, CA_CAP + 6) * (1 - on(f, yours - 12))} color={colors.text} />
			<Under main="YOURS MAY BE DIFFERENT" sub="Check your state and your own document" o={on(f, yours)} />
			<Label x={1824} y={984} size={32} color={colors.sub} align="right" spacing={0}>Cal. Civil Code 5605(b)</Label>
		</Hall>
	);
};

const Arizona: React.FC = () => {
	const f = useCurrentFrame();
	const at = (p: string): number => within(p) - AZ;
	const b = PAGES.az.box;
	const yes = at('An actual yes');
	const y = centre(b.twenty).y + 90;
	return (
		<PageShot page={PAGES.az} length={CA_CAP - AZ} source="A.R.S. 33-1803(A), azleg.gov" stops={[{at: 0, x: 840, y: 420, zoom: 0.88}, {at: at('going up more than'), x: 840, y, zoom: 0.98}]} says={[{at: 24, boxes: b.number, quiet: at('going up more than')}, {at: at('going up more than'), over: 60, boxes: b.twenty}, {at: at('takes a yes'), over: 70, boxes: b.approval}]}>
			<Under main="ARIZONA: OVER 20% NEEDS A YES" sub="Most of the members, planned communities" o={on(f, at('going up more than')) * (1 - on(f, yes - 12))} color={colors.text} />
			<Under main="ARIZONA: AN ACTUAL YES" sub="Most of the members, planned communities" o={on(f, yes)} />
		</PageShot>
	);
};

const LastWord: React.FC = () => {
	const f = useCurrentFrame();
	const at = (p: string): number => within(p) - LAST;
	const b = PAGES.statement.box;
	const when = at('When the court cases');
	return (
		<PageShot page={PAGES.statement} length={END - LAST} source="Statement: magnoliacovehoa.com, read 23 DEC 2026" stops={[{at: 0, x: 912, y: 1780, zoom: 0.86}, {at: when, x: 912, y: centre(b.down).y - 20, zoom: 0.95}]} says={[{at: when, over: Math.max(60, at('it says the fee can come down') - when + 60), boxes: b.down}]}>
			<Under main="THE ASSOCIATION: NOT FOREVER" sub="The fee can come down, it says" o={on(f, 10)} color={colors.keep} />
		</PageShot>
	);
};

const PARTS: ReadonlyArray<readonly [number, React.FC]> = [[START, Vote], [LAW, NcLaw], [ROOM, Empty], [NEW, Built], [FL, Florida], [FL_IF, FloridaPromise], [HERE, Here], [CA, California], [CA_PAYS, CaliforniaPays], [AZ, Arizona], [CA_CAP, CaliforniaCap], [LAST, LastWord]];
export const States: React.FC = () => (
	<>
		{PARTS.map(([from, Part], i) => (
			<Sequence key={from} from={from - START} durationInFrames={(PARTS[i + 1]?.[0] ?? END) - from}>
				<Part />
			</Sequence>
		))}
	</>
);
