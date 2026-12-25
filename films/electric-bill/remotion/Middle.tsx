import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import * as THREE from 'three';
import {colors} from '../../../lib/remotion/brand';
import {Label, off, on, Tag} from '../../../lib/remotion/kit';
import {ease, physical, tween} from '../../../lib/remotion/motion';
import {PageShot, Under} from '../../hoa-fees/remotion/PageShot';
import {useFontsReady} from '../../hoa-fees/remotion/Paper3D';
import {HangingBill} from './Bills3D';
import {cues} from './cues';
import {AUCTION, Britain, centreOf, States} from './Map3D';
import {Photo} from './Photo';
import {MapAshburn} from './Places3D';
import {type Cam, project} from './project';
import {hOf, PylonLabels, PylonRow, xOf} from './PylonRow';
import {DataCenter, mix, Stage, Station, Town, type V3} from './Set3D';

// From "where is it on your bill" to the twenty-nine billion. Frames in this file are film frames: `useFilm` adds the start back.

const start = (s: string): number => cues.sentence(s).from;
const useFilm = (from: number): number => useCurrentFrame() + from;
const span = (from: number, to: number) => (s: string): number => cues.within(s, from, to).start;

// ---- 1. Where it sits: the supply line, the utility's own page, Georgia, Great Britain (E03, E34, E35, E26) ----
const W0 = start('So where is it on your bill');
const W1 = start("The utility's own guide says so");
const W2 = start('No line like that');
const W3 = start('So most of us are paying');
export const WHERE_FRAMES = W3 - W0;

const SupplyLine: React.FC = () => {
	const f = useFilm(W0);
	const at = span(W0, W1);
	const ready = useFontsReady();
	const look = at('Look for a line');
	const inside = at('tucked inside');
	const k = tween(f, look - 20, inside + 20, 0, 1, ease.camera);
	const d = tween(f, W0, W1, 0, 1, ease.drift);
	if (!ready) return null;
	return (
		<>
		<Stage from={[-1.6 + 1.2 * d, 0.2, 9.6 - 3.3 * k - 0.7 * d]} to={[-0.75 * k, 0.75 * k - 0.1, 0]} fov={36} ground={false}>
			<HangingBill p={[0, 3, 0]} turn={-0.16 + 0.24 * d} swing={0.05 * Math.sin(f * 0.02)} look={{total: '$183', month: 'Your bill', supply: tween(f, look + 20, look + 50, 0, 1, ease.draw), torn: 0, ask: 0, inside: tween(f, inside, inside + 24, 0, 1)}} />
			<pointLight position={[0, 5, 6]} intensity={60} distance={24} color="#FFE8BF" />
		</Stage>
		<Tag x={96} y={64}>EXAMPLE BILL</Tag>
		</>
	);
};

const Guide: React.FC = () => {
	const f = useCurrentFrame() + W1;
	const at = span(W1, W2);
	const says = at('small print') - W1;
	const profit = at('makes no profit');
	return (
		<PageShot
			dir="electric-bill"
			page={{file: 'page_guide.jpg', w: 1823, h: 2785}}
			stops={[{at: 0, x: 900, y: 420, zoom: 0.95}, {at: says, x: 640, y: 290, zoom: 1.42}]}
			says={[{at: says, over: 40, boxes: [[115, 283, 278, 32]]}, {at: says + 46, over: 40, boxes: [[412, 283, 372, 32]]}]}
			length={W2 - W1}
			source="PSE&G, Understanding Your Bill, August 2026, page 3"
		>
			<Under main="Energy and capacity: one combined charge" o={on(f, says + W1 + 20) * off(f, profit - 10)} />
			<Under main="The utility earns no profit on supply" sub="N.J. Board of Public Utilities" o={on(f, profit + 6)} />
		</PageShot>
	);
};

const [GX, GY] = centreOf('Georgia');
const Elsewhere: React.FC = () => {
	const f = useFilm(W2);
	const at = span(W2, W3);
	const georgia = at('Georgia');
	const nine = at('nine dollars');
	const gb = at('Great Britain');
	const cap = at('price cap');
	const go = tween(f, W2, georgia + 40, 0, 1, ease.camera);
	const over = tween(f, gb - 50, gb + 14, 0, 1, ease.camera);
	const d = tween(f, W2, W3, 0, 1, ease.drift);
	const bx = 15.5; // east of the country, clear of it
	const cam: Cam = {
		from: [(GX - 1.6) * go + (bx - GX) * over - 1 + 1.6 * d, 13 - 6.2 * go - 0.6 * over, 9 + 0.2 * go - 1.5 * over - 1.1 * tween(f, georgia + 30, gb - 60, 0, 1, ease.drift)],
		to: [(GX - 1.6) * go + (bx - GX) * over, 0.2, GY * go * (1 - over)],
		fov: 38,
	};
	const g = project(cam, [GX - 0.12, 0.9, GY]);
		const rise = tween(f, georgia - 6, georgia + 30, 0, 1, ease.arrive);
	return (
		<>
			<Stage {...cam}>
				<States look={(n) => (n === 'Georgia' ? {lift: rise, tone: rise, color: colors.marker} : undefined)} />
				<Britain at={[bx, 0, 0]} look={{lift: tween(f, gb - 6, gb + 30, 0, 1, ease.arrive), tone: tween(f, gb - 6, gb + 30, 0, 1), color: colors.taker}} />
			</Stage>
			<Label x={g.x} y={g.y - 26} size={46} font="display" weight={900} align="center" color={colors.ink} opacity={rise * off(f, gb - 70)}>Georgia</Label>
			<Label x={96} y={760} size={130} font="display" weight={900} color={colors.marker} opacity={on(f, nine) * off(f, gb - 60)}>+$8.95 a month</Label>
			<Label x={100} y={916} size={40} color={colors.text} opacity={on(f, nine + 14) * off(f, gb - 60)}>typical home, last big share of two reactors, projected in 2023</Label>
			<Label x={96} y={470} size={84} font="display" weight={900} color={colors.taker} opacity={on(f, gb + 6)}>Great Britain</Label>
			<Label x={100} y={580} size={42} color={colors.text} opacity={on(f, cap)}>inside the energy price cap</Label>
		</>
	);
};

const VOGTLE = {from: start('In Georgia, the last big share') + 10, turn: cues.within('two new nuclear', W2, W3).start - 6, to: cues.within('nine dollars', W2, W3).start - 6};
export const Where: React.FC = () => (
	<AbsoluteFill style={{backgroundColor: colors.bg}}>
		<Sequence durationInFrames={W1 - W0}><SupplyLine /></Sequence>
		<Sequence from={W1 - W0} durationInFrames={W2 - W1}><Guide /></Sequence>
		<Sequence from={W2 - W0} durationInFrames={W3 - W2}><Elsewhere /></Sequence>
		<Sequence from={VOGTLE.from - W0} durationInFrames={VOGTLE.turn - VOGTLE.from}>
			<Photo file="ph_vogtle.jpg" w={3148} h={2350} from={{x: 0.55, y: 0.42, zoom: 1.04}} to={{x: 0.34, y: 0.56, zoom: 1.28}} length={VOGTLE.turn - VOGTLE.from} place="Plant Vogtle, Georgia" note="The new reactors’ site being cleared, OCT 2011" credit="Charles C Watson Jr, CC BY-SA 3.0" />
		</Sequence>
		<Sequence from={VOGTLE.turn - W0} durationInFrames={VOGTLE.to - VOGTLE.turn}>
			<Photo file="map_vogtle.jpg" w={4000} h={4000} from={{x: 0.48, y: 0.52, zoom: 1.02}} to={{x: 0.43, y: 0.48, zoom: 1.5}} length={VOGTLE.to - VOGTLE.turn} place="Plant Vogtle, Georgia" note="The same site from above, SEP 2025" credit="USDA aerial photo" />
		</Sequence>
	</AbsoluteFill>
);

// ---- 2. Somebody big moves in next door ----
const N1 = start('In New Jersey, the price of capacity');
const FIGHT = start("That's the fight behind");
export const NEXT_DOOR_FRAMES = N1 - W3;
export const NextDoor: React.FC = () => {
	const f = useFilm(W3);
	const {fps} = useVideoConfig();
	const at = span(W3, N1);
	const big = at('somebody big');
	const more = at('needs more');
	const d = tween(f, W3, N1, 0, 1, ease.drift);
	const wide = tween(f, big - 40, more + 60, 0, 1, ease.camera);
	const up = (k: number): number => tween(f, big + k * 16, big + 50 + k * 16, 0, 1, ease.arrive);
	return (
		<AbsoluteFill style={{backgroundColor: colors.bg}}>
			<Stage from={[9 - 13 * d, 7 + 4 * wide, 17 + 6 * wide]} to={[1.5 * wide, 1, -4.5 * wide]} fov={38} fog={[40, 110]}>
				<Station p={[0, 0, 0]} />
				<Town />
				{([[-9, -14], [0.5, -15.5], [10, -14]] as const).map(([x, z], i) => (
					<DataCenter key={x} p={[x, 0, z]} size={[8, 3.6, 5]} built={up(i) > 0 ? 1 : 0} rise={up(i)} />
				))}
				{([[-17, 1.5], [18.5, 2]] as const).map(([x, z], i) => {
					const s = physical(f, fps, more + i * 14);
					return s > 0.02 ? <Station key={x} p={[x, 0, z]} scale={s} /> : null;
				})}
			</Stage>
			<Tag x={96} y={64}>ILLUSTRATION</Tag>
			<Sequence from={FIGHT - W3} durationInFrames={N1 - FIGHT}>
				<Photo file="ph_lines.jpg" w={3264} h={2448} from={{x: 0.52, y: 0.62, zoom: 1.02}} to={{x: 0.54, y: 0.4, zoom: 1.2}} length={N1 - FIGHT} place="Mercer County, New Jersey" note="AUG 2013" credit="Famartin, CC BY-SA 3.0" />
			</Sequence>
		</AbsoluteFill>
	);
};

// ---- 3. The price, to scale (E42, E43, E52, E31) ----
const P1 = start('Take enough power');
const P2 = start('So tell me');
export const PRICE_FRAMES = P2 - N1;

const AuctionMap: React.FC = () => {
	const f = useFilm(N1);
	const at = span(N1, P1);
	const nj = at('New Jersey');
	const auction = at('an auction');
	const ohio = at('Ohio');
	const chicago = at('Chicago');
	const d = tween(f, N1, P1, 0, 1, ease.drift);
	const when = (n: string): number => (n === 'New Jersey' ? nj : n === 'Ohio' ? ohio : n === 'Illinois' ? chicago : auction + 10 + AUCTION.indexOf(n) * 4);
	const cam: Cam = {from: [5.6 - 1.4 * d, 10.6 - 1.6 * d, 6.6], to: [4.2, 0, -0.7], fov: 38};
	const name = (n: string, dx = 0, dz = 0): React.ReactNode => {
		const [x, y] = centreOf(n);
		const p = project(cam, [x + dx, 0.7, y + dz]);
		return <Label x={p.x} y={p.y - 24} size={40} weight={700} align="center" color={colors.ink} opacity={on(f, when(n) + 6)}>{n}</Label>;
	};
	const [jx, jy] = centreOf('New Jersey');
	const j = project(cam, [jx + 0.35, 0.7, jy]);
	return (
		<>
			<Stage {...cam}>
				<States look={(n) => {
					if (!AUCTION.includes(n)) return undefined;
					const t = tween(f, when(n) - 6, when(n) + 24, 0, 1, ease.arrive);
					return {lift: 0.6 * t, tone: n === 'New Jersey' ? t : 0.8 * t, color: n === 'New Jersey' ? colors.charge : colors.marker};
				}} />
			</Stage>
			{name('Ohio')}
			{name('Illinois')}
			<Label x={j.x + 20} y={j.y - 26} size={48} font="display" weight={900} color={colors.charge} opacity={on(f, nj)}>New Jersey</Label>
			<Label x={96} y={940} size={38} color={colors.text} opacity={on(f, auction + 20)}>One auction: all or parts of 13 states, and D.C.</Label>
		</>
	);
};

/** Two hundred small homes behind the pylon, in two instanced meshes. */
const Homes: React.FC<{up: number; lit: number}> = ({up, lit}) => {
	const walls = useRef<THREE.InstancedMesh>(null);
	const lamps = useRef<THREE.InstancedMesh>(null);
	useLayoutEffect(() => {
		const m = new THREE.Matrix4();
		for (let i = 0; i < 200; i++) {
			const x = ((i % 20) - 9.5) * 0.95 + xOf(3);
			const z = -2.4 - Math.floor(i / 20) * 1.15;
			const s = Math.max(0.001, Math.min(1, up * 3 - (i % 20) * 0.05 - Math.floor(i / 20) * 0.15));
			walls.current?.setMatrixAt(i, m.makeScale(1, s, 1).setPosition(x, 0.2 * s, z));
			lamps.current?.setMatrixAt(i, m.makeScale(1, s, 1).setPosition(x, 0.2 * s, z + 0.32));
		}
		for (const r of [walls, lamps]) if (r.current) r.current.instanceMatrix.needsUpdate = true;
	}, [up]);
	return (
		<>
			<instancedMesh ref={walls} args={[undefined, undefined, 200]} castShadow frustumCulled={false}><boxGeometry args={[0.5, 0.4, 0.6]} /><meshStandardMaterial color="#6E8C7F" roughness={0.9} /></instancedMesh>
			<instancedMesh ref={lamps} args={[undefined, undefined, 200]} frustumCulled={false}><planeGeometry args={[0.26, 0.17]} /><meshBasicMaterial color={mix('#12261F', '#FFD98A', lit)} /></instancedMesh>
		</>
	);
};

const Pylons: React.FC = () => {
	const f = useFilm(P1);
	const at = span(P1, P2);
	const {fps} = useVideoConfig();
	const homes = at('hundreds of homes');
	const fifty = at('fifty-four');
	const two = at('two hundred and seventy');
	const five = at('Five times');
	const jumped = at('jumped around');
	const since = at('every one of those');
	const show = (i: number): number => {
		if (i === 3) return physical(f, fps, P1 + 20);
		if (i === 4) return physical(f, fps, two - 26, {damping: 16, stiffness: 90});
		if (i < 3) return physical(f, fps, jumped - 10 + (2 - i) * 9);
		return physical(f, fps, since + (i - 5) * 16);
	};
	const wide = tween(f, jumped - 60, since + 40, 0, 1, ease.camera);
	const d = tween(f, P1, P2, 0, 1, ease.drift);
	const near = tween(f, fifty, two + 20, 0, 1, ease.camera);
	const cx = xOf(3) + 1.2 * near;
	const cam: Cam = {
		from: [cx - 3.4 * (1 - wide) + 1.5 * d - cx * wide, 3.4 + 1.1 * wide, 11 + 6.5 * near + 11.1 * wide - 1.6 * tween(f, since + 30, P2, 0, 1, ease.drift)],
		to: [cx * (1 - wide), 1.7 + 2.5 * near - 0.2 * wide, 0],
		fov: 38,
	};
	const tint = (i: number): string => (i === 3 ? '#E9F3EE' : i >= 4 ? colors.charge : '#A9C2B8');
	return (
		<>
			<Stage {...cam} fog={[45, 120]}>
				{wide < 0.99 ? <Homes up={tween(f, P1, homes, 0, 1) * (1 - wide)} lit={tween(f, homes - 20, homes + 20, 0, 1)} /> : null}
				<PylonRow show={show} color={(i) => (i >= 4 ? '#FF8A80' : '#C9D8D0')} />
			</Stage>
			<PylonLabels cam={cam} size={Math.round(96 - 40 * wide)} color={tint} o={(i) => (i === 3 ? on(f, fifty) : i === 4 ? on(f, two + 6) : i < 3 ? on(f, jumped + 16) : on(f, since + 20 + (i - 5) * 16))} />
			<Label x={96} y={64} size={40} color={colors.text} opacity={on(f, P1 + 20)}>Price to keep one megawatt ready for one day</Label>
			<Label x={96} y={118} size={34} color={colors.sub} opacity={on(f, P1 + 30)}>PSE&amp;G&rsquo;s part of New Jersey; each year starts in June</Label>
			<Label x={1824} y={60} size={120} font="display" weight={900} align="right" color={colors.charge} opacity={on(f, five, 10) * off(f, jumped - 20)}>5 times</Label>
		</>
	);
};

export const Price: React.FC = () => (
	<AbsoluteFill style={{backgroundColor: colors.bg}}>
		<Sequence durationInFrames={P1 - N1}><AuctionMap /></Sequence>
		<Sequence from={P1 - N1} durationInFrames={P2 - P1}><Pylons /></Sequence>
	</AbsoluteFill>
);

// ---- 4. Who moved in: $29 billion, block by block, then the cap (E09, E16) ----
const M1 = start("And it's still happening");
const M2 = start("And here's the part");
export const WHO_FRAMES = M2 - P2;

/** Twenty-nine blocks, a billion dollars each, one layer in the square: the station stays in sight behind them. */
const BLOCKS: ReadonlyArray<V3> = Array.from({length: 29}, (_, i) => [((i % 10) - 4.5) * 1.4, 0.45, 6.7 + Math.floor(i / 10) * 1.45] as const);

const Billions: React.FC = () => {
	const f = useFilm(P2);
	const {fps} = useVideoConfig();
	const at = span(P2, M1);
	const dc = at('Data centers');
	const gone = at('one thing taken out');
	const sum = at('twenty-nine billion');
	const estimate = at("That's its estimate");
	const share = at('spread across');
	const d = tween(f, P2, M1, 0, 1, ease.drift);
	const low = tween(f, dc, sum, 0, 1, ease.camera);
	const cam: Cam = {from: [-13 + 20 * d, 11 - 2.5 * low, 22 + 3 * low], to: [0, 1.2 + 2.6 * low, -5 + 9 * low], fov: 38};
	const out = tween(f, gone, gone + 40, 0, 1, ease.camera);
	return (
		<>
			<Stage {...cam} fog={[45, 120]}>
				<Station p={[0, 0, 0]} />
				<Town lit={(i) => (f > share ? 0.5 + 0.5 * on(f, share + i * 3) : 1)} />
				{([[-9, -14], [0.5, -15.5], [10, -14]] as const).map(([x, z]) => (
					<DataCenter key={x} p={[x, 0, z]} size={[8, 3.6, 5]} built={1 - out} ghost={out} />
				))}
				{BLOCKS.map(([x, y, z], i) => {
					const s = physical(f, fps, sum - 50 + i * 2.4, {damping: 15});
					return s > 0.01 ? (
						<mesh key={i} position={[x, y + 7 * (1 - s), z]} castShadow receiveShadow>
							<boxGeometry args={[1.2, 0.86, 1.2]} />
							<meshStandardMaterial color={colors.marker} emissive={colors.marker} emissiveIntensity={0.16} roughness={0.6} />
						</mesh>
					) : null;
				})}
			</Stage>
			<Tag x={96} y={64}>ILLUSTRATION</Tag>
			<Label x={1824} y={56} size={120} font="display" weight={900} align="right" color={colors.marker} opacity={on(f, sum)}>$29 billion</Label>
			<Label x={1824} y={200} size={38} align="right" color={colors.text} opacity={on(f, estimate)}>over four auctions: the market monitor&rsquo;s estimate</Label>
			<Label x={1824} y={256} align="right" size={36} color={colors.text} opacity={on(f, sum + 20)}>1 block = $1 billion</Label>
		</>
	);
};

const Cap: React.FC = () => {
	const f = useFilm(M1);
	const at = span(M1, M2);
	const newest = at('December twenty-second');
	const allow = at('as high as');
	const fourth = at('fourth time');
	const d = tween(f, M1, M2, 0, 1, ease.drift);
	const cam: Cam = {from: [13 - 3 * d, 5.2, 24 - 3 * d], to: [7.4, 5.1, 0], fov: 38};
	const cap = (i: number): number => (i < 5 ? 0 : i === 8 ? tween(f, allow, allow + 20, 0, 1, ease.arrive) : tween(f, fourth - 24 + (7 - i) * 9, fourth - 6 + (7 - i) * 9, 0, 1, ease.arrive));
	return (
		<>
			<Stage {...cam} fog={[45, 120]}>
				<PylonRow show={(i) => (i === 8 ? tween(f, M1, newest, 0.15, 1, ease.arrive) : 1)} color={(i) => (i >= 4 ? '#FF8A80' : '#C9D8D0')} cap={cap} />
			</Stage>
			<PylonLabels cam={cam} size={60} o={(i) => (i === 8 ? on(f, newest) : i >= 4 ? 0.85 : 0)} color={(i) => (i === 8 ? colors.marker : colors.text)} />
			<Label x={96} y={64} size={44} color={colors.text} opacity={on(f, newest)}>Auction result, 22 DEC 2026</Label>
			<Label x={96} y={126} size={44} color={colors.charge} weight={700} opacity={on(f, allow + 10)}>Red plate: the most the rules allow</Label>
		</>
	);
};

/** The real place, on its own words. */
const ASHBURN = {from: cues.within('Data centers', P2, M1).start - 8, to: cues.within('twenty-nine billion', P2, M1).start - 64};
export const WhoMovedIn: React.FC = () => (
	<AbsoluteFill style={{backgroundColor: colors.bg}}>
		<Sequence durationInFrames={M1 - P2}><Billions /></Sequence>
		<Sequence from={ASHBURN.from - P2} durationInFrames={ASHBURN.to - ASHBURN.from}>
			<MapAshburn length={ASHBURN.to - ASHBURN.from} />
		</Sequence>
		<Sequence from={M1 - P2} durationInFrames={M2 - M1}><Cap /></Sequence>
	</AbsoluteFill>
);
export const TALLEST = hOf(8);
