import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import * as THREE from 'three';
import {channel, colors} from '../../../lib/remotion/brand';
import {fontStacks} from '../../../lib/remotion/fonts';
import {Label, off, on, Tag} from '../../../lib/remotion/kit';
import {Mark} from '../../../lib/remotion/Mark';
import {ease, physical, tween} from '../../../lib/remotion/motion';
import {PageShot, Under} from '../../hoa-fees/remotion/PageShot';
import {useFontsReady} from '../../hoa-fees/remotion/Paper3D';
import {HangingBill} from './Bills3D';
import {cues} from './cues';
import {centreOf, States} from './Map3D';
import {MapBesideHomes, MapPhoenix} from './Places3D';
import {Photo} from './Photo';
import {type Cam, project} from './project';
import {PylonLabels, PylonRow, xOf} from './PylonRow';
import {DataCenter, House, Stage, Station, Town, Wire} from './Set3D';

// From the forecast to the sign-off.

const start = (s: string): number => cues.sentence(s).from;
/** Dark foot under the lower labels, so they never sit on a bright object. */
const Scrim: React.FC = () => <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 440, background: `linear-gradient(0deg, ${colors.bg} 50%, transparent)`}} />;
const useFilm = (from: number): number => useCurrentFrame() + from;
const span = (from: number, to: number) => (s: string): number => cues.within(s, from, to).start;

// ---- 1. Four parts in ten (E44, E45, E46, E39, E40) ----
const F0 = start("And here's the part");
const F1 = start('Will it all get built');
const F2 = start('Now, the data centers have an answer');
export const FORECAST_FRAMES = F2 - F0;
const PROOF = 214;

const Field: React.FC = () => {
	const f = useFilm(F0);
	const at = span(F0, F2);
	const lots = at('a lot of data centers');
	const year = at('twenty twenty-nine');
	const was = at('How much of that');
	const four = at('four parts');
	const six = at('other six');
	const nobody = at('Nobody knows');
	const pjm = at('The grid operator says it checks');
	const dog = at('The watchdog says');
	const again = at('run again');
	const no = at('The grid operator says no');
	const ruling = at('no ruling');
	const d = tween(f, F0, F2, 0, 1, ease.drift);
	const down = tween(f, lots, four, 0, 1, ease.camera);
	const cam: Cam = {from: [-12 + 17 * d, 9 + 5 * down, 24 + 3 * down - 5 * tween(f, pjm, F2, 0, 1, ease.drift)], to: [0, -0.6 * down, -1.4 + 2 * down], fov: 38};
	const without = tween(f, again, again + 50, 0, 1, ease.camera) * (1 - tween(f, no, no + 20, 0, 1));
	return (
		<>
			<Stage {...cam} fog={[45, 120]}>
				{Array.from({length: 10}, (_, i) => {
					const x = ((i % 5) - 2) * 6.6;
					const z = i < 5 ? 3 : -5;
					const there = i < 4;
					const rise = tween(f, F0 + 6 + i * 9, F0 + 60 + i * 9, 0.02, 1, ease.arrive);
					const full = tween(f, lots - 10 + i * 5, lots + 24 + i * 5, 0, 1);
					const only = there ? 0 : tween(f, was + 10 + i * 5, was + 50 + i * 5, 0, 1);
					const pulse = there ? 0 : 0.25 * on(f, six) * (0.5 + 0.5 * Math.sin(f * 0.07));
					return <DataCenter key={i} p={[x, 0, z]} size={[5.2, 2.3, 4]} rise={rise} built={full * (1 - only)} ghost={Math.max(1 - full, only * (0.75 + pulse) * (1 - 0.85 * without))} />;
				})}
			</Stage>
			<Tag x={96} y={64}>ILLUSTRATION</Tag>
			<Label x={1824} y={56} size={120} font="display" weight={900} align="right" color={colors.marker} opacity={on(f, year) * off(f, lots)}>2029</Label>
			<Label x={1824} y={56} size={84} font="display" weight={900} align="right" color={colors.taker} opacity={on(f, lots + 20)}>27,604 MW</Label>
			<Label x={1824} y={156} size={38} align="right" color={colors.text} opacity={on(f, lots + 30)}>of data centers in the 2029 forecast</Label>
			<Label x={96} y={836} size={110} font="display" weight={900} color={colors.marker} opacity={on(f, four) * off(f, pjm - 20)}>4 in 10 already there</Label>
			<Label x={100} y={968} size={40} color={colors.text} opacity={on(f, four + 14) * off(f, pjm - 20)}>10,782 MW, July 2026: the market monitor&rsquo;s count</Label>
			<Label x={960} y={400} size={330} font="display" weight={900} align="center" color={colors.marker} opacity={0.9 * on(f, nobody) * off(f, pjm - 20)}>?</Label>
			<Label x={96} y={776} size={56} weight={700} color={colors.taker} opacity={on(f, pjm)}>Grid operator: demand is showing up</Label>
			<Label x={96} y={856} size={56} weight={700} color={colors.marker} opacity={on(f, dog)}>Market watchdog: too high, run it again</Label>
			<Label x={96} y={936} size={56} weight={700} color={colors.text} opacity={on(f, ruling)}>Docket EL27-21: no ruling yet</Label>
		</>
	);
};

const SHOWING = {from: start('The grid operator says it checks') - 4, to: start('The watchdog says the forecast') - 6};
const PLANNED = {from: cues.within('without the data centers still', F1, F2).start - 6, to: start('The grid operator says no') - 6};
const MonitorPage: React.FC = () => (
	<PageShot
		dir="electric-bill"
		page={{file: 'page_monitor.jpg', w: 1828, h: 2365}}
		stops={[{at: 0, x: 752, y: 1580, zoom: 1.64}]}
		says={[{at: 8, over: 30, boxes: [[1125, 1466, 122, 46]]}, {at: 50, over: 30, boxes: [[288, 1605, 122, 46]]}]}
		length={PROOF}
		source="Market monitor, docket EL27-21, 17 DEC 2026, page 7"
	>
		<Under main="27,604 in the forecast. 10,782 there in July." o={1} />
	</PageShot>
);

export const Forecast: React.FC = () => {
	const proof = cues.within("By the watchdog's count", F0, F2).start - F0;
	return (
		<AbsoluteFill style={{backgroundColor: colors.bg}}>
			<Field />
			<Sequence from={proof} durationInFrames={Math.min(PROOF, F1 - F0 - proof)}>
				<MonitorPage />
			</Sequence>
			<Sequence from={SHOWING.from - F0} durationInFrames={SHOWING.to - SHOWING.from}>
				<Photo file="map_henrico.jpg" w={4000} h={4000} from={{x: 0.5, y: 0.6, zoom: 1.05}} to={{x: 0.46, y: 0.42, zoom: 1.3}} length={SHOWING.to - SHOWING.from} place="Henrico County, Virginia" note="A data center campus still being built, JUN 2025" credit="USDA aerial photo" />
			</Sequence>
			<Sequence from={PLANNED.from - F0} durationInFrames={PLANNED.to - PLANNED.from}>
				<Photo file="map_mecklenburg.jpg" w={3600} h={3600} from={{x: 0.5, y: 0.5, zoom: 1.02}} to={{x: 0.5, y: 0.56, zoom: 1.3}} length={PLANNED.to - PLANNED.from} place="Mecklenburg County, Virginia" note="A data center being built, JUN 2025" credit="USDA aerial photo" />
			</Sequence>
		</AbsoluteFill>
	);
};

// ---- 2. The data centers' answer (E12, E13, E37, E15) ----
const A1 = start('But on that first big jump');
const A2 = start('So where does the money go');
export const ANSWER_FRAMES = A2 - F2;

const Shared: React.FC = () => {
	const f = useFilm(F2);
	const at = span(F2, A1);
	const smaller = at('smaller');
	const wires = at('the wires');
	const one = at('one more');
	const study = at('a study');
	const paid = at('paid for');
	const d = tween(f, F2, A1, 0, 1, ease.drift);
	const posts = [-12, -6, 0, 6, 12];
	const cam: Cam = {from: [-7 + 11 * d, 5.4, 17.5], to: [1.5, 0.7, 0], fov: 38};
	const arrive = tween(f, one - 30, one + 20, 0, 1, ease.arrive);
	return (
		<>
			<Stage {...cam} fog={[40, 110]}>
				{posts.map((x) => (
					<mesh key={x} position={[x, 2, 0]} castShadow>
						<cylinderGeometry args={[0.09, 0.13, 4, 10]} />
						<meshStandardMaterial color="#8B6B4B" roughness={0.9} />
					</mesh>
				))}
				{posts.slice(1).map((x, i) => <Wire key={x} a={[posts[i] ?? 0, 3.9, 0]} b={[x, 3.9, 0]} lit={tween(f, wires - 20 + i * 8, wires + 12 + i * 8, 0, 1)} />)}
				{[-9, -4.5, 0, 4.5].map((x) => <House key={x} p={[x, 0, 3.6]} />)}
				<DataCenter p={[8.5, 0, -5.2]} size={[9, 3.4, 5]} rise={arrive} built={arrive > 0 ? 1 : 0} />
				{arrive > 0.9 ? <Wire a={[6, 3.9, 0]} b={[7.2, 3.1, -2.66]} lit={1} color={colors.taker} sag={0.1} /> : null}
			</Stage>
			<Tag x={96} y={64}>ILLUSTRATION</Tag>
			<Label x={96} y={850} size={64} font="display" weight={900} color={colors.taker} opacity={on(f, smaller) * off(f, study - 20)}>One more to split the cost with</Label>
			<Label x={96} y={830} size={52} weight={700} color={colors.text} opacity={on(f, study)}>Study: no evidence that others subsidize them</Label>
			<Label x={96} y={906} size={42} color={colors.marker} opacity={on(f, paid)}>Paid for by the industry (E3 for the Data Center Coalition)</Label>
		</>
	);
};

const Half: React.FC = () => {
	const f = useFilm(A1);
	const at = span(A1, A2);
	const half = at('about half');
	const other = at('The other half');
	const old = at('old plants closing');
	const supply = at('not enough supply');
	const rules = at('changes to the rules');
	const d = tween(f, A1, A2, 0, 1, ease.drift);
	const cam: Cam = {from: [xOf(4) - 5 + 3 * d, 4, 16.5 - 1.2 * d], to: [xOf(4) + 3, 3.9, 0], fov: 38};
	const low = project(cam, [xOf(4) + 1.1, 2.6, 0]);
	const high = project(cam, [xOf(4) + 1, 6.2, 0]);
	return (
		<>
			<Stage {...cam} fog={[45, 120]}>
				<PylonRow show={(i) => (i === 3 || i === 4 ? 1 : 0)} color={(i) => (i === 4 ? '#FF8A80' : '#C9D8D0')} half={tween(f, half - 10, half + 26, 0, 1, ease.arrive)} rest={tween(f, other - 6, other + 26, 0, 1, ease.arrive)} />
			</Stage>
			<PylonLabels cam={cam} size={72} o={(i) => (i === 3 || i === 4 ? 1 : 0)} />
			<Label x={low.x + 30} y={low.y - 40} size={60} font="display" weight={900} color={colors.taker} opacity={on(f, half + 8)}>About half of the jump:</Label>
			<Label x={low.x + 30} y={low.y + 34} size={60} font="display" weight={900} color={colors.taker} opacity={on(f, half + 14)}>data centers</Label>
			<Label x={high.x + 60} y={high.y - 50} size={46} weight={700} color={colors.text} opacity={on(f, other)}>The other half:</Label>
			<Label x={high.x + 60} y={high.y + 16} size={42} color={colors.text} opacity={on(f, old)}>old plants closing</Label>
			<Label x={high.x + 60} y={high.y + 72} size={42} color={colors.text} opacity={on(f, supply)}>not enough supply</Label>
			<Label x={high.x + 60} y={high.y + 128} size={42} color={colors.text} opacity={on(f, rules)}>changes to the rules</Label>
			<Label x={1824} y={64} size={32} align="right" color={colors.sub}>The industry&rsquo;s own summary (E3 for the Data Center Coalition)</Label>
		</>
	);
};

export const Answer: React.FC = () => (
	<AbsoluteFill style={{backgroundColor: colors.bg}}>
		<Sequence durationInFrames={A1 - F2}><Shared /></Sequence>
		<Sequence from={A1 - F2} durationInFrames={A2 - A1}><Half /></Sequence>
	</AbsoluteFill>
);

// ---- 3. Where the money goes: 128 stations, one of them new (E18, E30) ----
const B1 = start("And you don't need an auction");
export const MONEY_FRAMES = B1 - A2;
const COLS = 16;
const ROWS = 8;
const NEW = 5 * COLS + 9;
const cell = (i: number): readonly [number, number] => [((i % COLS) - 7.5) * 3, (Math.floor(i / COLS) - 5) * 3.4];

/** 128 plain stations drawn in three instanced meshes: 1,028 of 131,466 MW is one in 128. */
const Fleet: React.FC<{lamps: number; fresh: number}> = ({lamps, fresh}) => {
	const hall = useRef<THREE.InstancedMesh>(null);
	const door = useRef<THREE.InstancedMesh>(null);
	const tower = useRef<THREE.InstancedMesh>(null);
	const m = useMemo(() => new THREE.Matrix4(), []);
	useLayoutEffect(() => {
		const parts = [[hall, 0, 0.6, 0], [door, 0, 0.45, 0.93], [tower, 1.05, 1.05, -0.3]] as const;
		for (const [ref, dx, dy, dz] of parts) {
			const mesh = ref.current;
			if (!mesh) continue;
			for (let i = 0; i < COLS * ROWS; i++) {
				const [x, z] = cell(i);
				mesh.setMatrixAt(i, m.makeTranslation(x + dx, dy, z + dz));
				const isNew = i === NEW;
				const c = ref === door ? new THREE.Color('#0E211B').lerp(new THREE.Color('#FFD98A'), lamps) : new THREE.Color('#A34E3D');
				mesh.setColorAt(i, isNew ? c.lerp(new THREE.Color(ref === door ? '#FFFFFF' : colors.keep), fresh) : c);
			}
			mesh.instanceMatrix.needsUpdate = true;
			if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
		}
	}, [m, lamps, fresh]);
	const n = COLS * ROWS;
	return (
		<>
			<instancedMesh ref={hall} args={[undefined, undefined, n]} castShadow receiveShadow frustumCulled={false}><boxGeometry args={[1.7, 1.2, 1.8]} /><meshStandardMaterial roughness={0.85} /></instancedMesh>
			<instancedMesh ref={door} args={[undefined, undefined, n]} frustumCulled={false}><boxGeometry args={[1.2, 0.8, 0.08]} /><meshBasicMaterial /></instancedMesh>
			<instancedMesh ref={tower} args={[undefined, undefined, n]} castShadow frustumCulled={false}><boxGeometry args={[0.45, 2.1, 0.5]} /><meshStandardMaterial roughness={0.85} /></instancedMesh>
		</>
	);
};

const OLD = {from: start('Some of that keeps old plants') - 4, to: start('But in that newest auction') - 6};
export const Money: React.FC = () => {
	const f = useFilm(A2);
	const at = span(A2, B1);
	const plants = at('power plants');
	const ready = at('promise to be ready');
	const fresh = at('brand new plants');
	const less = at('less than one percent');
	const twice = at('twice as fast');
	const mostly = at('So mostly');
	const d = tween(f, A2, B1, 0, 1, ease.drift);
	const near = tween(f, fresh - 30, less + 20, 0, 1, ease.camera) * (1 - tween(f, twice - 70, mostly, 0, 1, ease.camera));
	const [nx, nz] = cell(NEW);
	const cam: Cam = {from: [-10 + 16 * d + (nx + 2) * near * 0.6, 13 - 6.5 * near, 25 - 9 * near], to: [nx * near, 0.4, -2 + (nz + 2) * near], fov: 38};
	const p = project(cam, [nx, 2.5, nz]);
	return (
		<AbsoluteFill style={{backgroundColor: colors.bg}}>
			<Stage {...cam} fog={[40, 95]}>
				<Fleet lamps={tween(f, plants - 10, ready + 30, 0, 1)} fresh={tween(f, fresh, fresh + 30, 0, 1)} />
				{Array.from({length: 26}, (_, i) => {
					const t = ((f - A2) / 150 + i / 26) % 1;
					const [x, z] = cell((i * 37) % (COLS * ROWS));
					const y = 1.3 + 6 * Math.sin(Math.PI * Math.min(1, t * 1.02)) * (1 - t * 0.2);
					// no coin comes near the lens, and none falls once the one new station is named
					const at3 = [x * t + (i - 13) * 0.6 * (1 - t), y, z * t + 16 * (1 - t)] as const;
					const far = Math.hypot(at3[0] - cam.from[0], at3[1] - cam.from[1], at3[2] - cam.from[2]);
					const s = Math.min(1, Math.max(0, (far - 9) / 5)) * (1 - near);
					if (s < 0.02) return null;
					return (
						<mesh key={i} scale={s} position={[...at3]} rotation={[Math.PI / 2, 0, f * 0.05 + i]}>
							<cylinderGeometry args={[0.32, 0.32, 0.08, 24]} />
							<meshStandardMaterial color={colors.marker} emissive={colors.marker} emissiveIntensity={0.3} metalness={0.3} roughness={0.4} />
						</mesh>
					);
				})}
			</Stage>
			<Tag x={96} y={64}>ILLUSTRATION</Tag>
			<Scrim />
			<Label x={96} y={850} size={72} font="display" weight={900} color={colors.marker} opacity={on(f, ready) * off(f, fresh - 24)}>Paid for the promise to be ready</Label>
			<Label x={p.x} y={p.y - 80} size={56} font="display" weight={900} align="center" color={colors.keep} opacity={on(f, fresh + 10) * off(f, twice - 40)}>New</Label>
			<Label x={96} y={830} size={90} font="display" weight={900} color={colors.keep} opacity={on(f, less) * off(f, twice - 30)}>Under 1% new</Label>
			<Label x={100} y={940} size={40} color={colors.text} opacity={on(f, less + 12) * off(f, twice - 30)}>1,028 of 131,466 MW bought in the newest auction</Label>
			<Label x={96} y={850} size={60} font="display" weight={900} color={colors.text} opacity={on(f, twice) * off(f, mostly - 10)}>Demand: twice as fast as building</Label>
			<Label x={100} y={934} size={40} color={colors.sub} opacity={on(f, twice + 10) * off(f, mostly - 10)}>the grid operator</Label>
			<Sequence from={OLD.from - A2} durationInFrames={OLD.to - OLD.from}><Photo file="map_conemaugh.jpg" w={2800} h={2800} from={{x: 0.52, y: 0.52, zoom: 1.02}} to={{x: 0.56, y: 0.4, zoom: 1.22}} length={OLD.to - OLD.from} place="Conemaugh coal plant, Pennsylvania" note="Once set to close in 2028. Photo OCT 2022" credit="USDA aerial photo" /></Sequence>
		</AbsoluteFill>
	);
};

// ---- 4. Arizona, and the new law (E47 to E51, E41, E50) ----
const L0 = start('So is anybody stopping it');
const L1 = start('When a new data center connects');
const L2 = start('In Georgia, in Arizona');
const Y0 = start("So here's what to do");
export const RULES_FRAMES = Y0 - B1;

const [AX, AY] = centreOf('Arizona');
const Arizona: React.FC = () => {
	const f = useFilm(B1);
	const {fps} = useVideoConfig();
	const at = span(B1, L0);
	const az = at('Arizona');
	const three = at('three to two');
	const pct = at('ten and eleven');
	const reopen = at('one of the yes votes');
	const utility = at('The utility says');
	const group = at('A conservation group');
	const rise = tween(f, az - 6, az + 30, 0, 1, ease.arrive);
	const go = tween(f, B1, az + 50, 0, 1, ease.camera);
	const d = tween(f, B1, L0, 0, 1, ease.drift);
	const cam: Cam = {from: [(AX + 1.9) * go + 1.2 - 3.4 * d, 13 - 6.2 * go - 1.5 * d, 9.5 - 0.6 * go + AY * go], to: [(AX + 1.9) * go, 0.3, AY * go], fov: 38};
	const p = project(cam, [AX, 0.9, AY + 0.55]);
	return (
		<>
			<Stage {...cam}>
				<States look={(n) => (n === 'Arizona' ? {lift: rise, tone: rise, color: colors.marker} : undefined)} />
				{[0, 1, 2, 3, 4].map((i) => {
					const s = physical(f, fps, three + i * 8);
					const yes = i < 3;
					const lean = i === 2 ? tween(f, reopen, reopen + 30, 0, 1, ease.camera) : 0;
					return s > 0.01 ? (
						<mesh key={i} position={[AX + 2.4 + i * 0.82 + (yes ? 0 : 0.35), 0.6 + 4 * (1 - s) + lean * 0.35, AY - 0.3]} rotation={[0, 0, -0.35 * lean]} castShadow>
							<boxGeometry args={[0.6, 0.9, 0.16]} />
							<meshStandardMaterial color={yes ? colors.keep : colors.charge} emissive={yes ? colors.keep : colors.charge} emissiveIntensity={0.2} roughness={0.6} />
						</mesh>
					) : null;
				})}
			</Stage>
			<Label x={p.x} y={p.y - 30} size={52} font="display" weight={900} align="center" color={colors.ink} opacity={rise}>Arizona</Label>
			<Label x={1824} y={64} size={84} font="display" weight={900} align="right" color={colors.text} opacity={on(f, three)}>3 yes, 2 no</Label>
			<Label x={1824} y={170} size={54} weight={700} align="right" color={colors.marker} opacity={on(f, pct)}>Homes: about 9.65% now, says the utility</Label>
			<Label x={1824} y={250} size={52} weight={700} align="right" color={colors.text} opacity={on(f, reopen)}>22 DEC: asked to reopen it</Label>
			<Label x={96} y={836} size={56} weight={700} color={colors.taker} opacity={on(f, utility)}>Utility: they&rsquo;ll pay what they cost</Label>
			<Label x={96} y={918} size={56} weight={700} color={colors.marker} opacity={on(f, group)}>Conservation group: homes still pay part</Label>
		</>
	);
};

const Law: React.FC = () => {
	const f = useCurrentFrame();
	const pass = cues.within("can't be passed on", L1, L2).start - L0;
	const said = L1 - L0;
	return (
		<PageShot
			dir="electric-bill"
			page={{file: 'page_law.jpg', w: 1824, h: 2736}}
			stops={[{at: 0, x: 912, y: 1720, zoom: 1.05}, {at: said, x: 925, y: 1830, zoom: 1.75}, {at: pass + 90, x: 925, y: 1845, zoom: 1.95}]}
			says={[{at: said + 20, over: 60, boxes: [[1090, 1787, 213, 24], [548, 1813, 755, 24]]}, {at: pass, over: 50, boxes: [[548, 1839, 755, 24], [548, 1864, 468, 24]]}]}
			length={L2 - L0}
			source="H.R. 2347, enrolled bill, section 229(b), page 106"
		>
			<Under main="The extra cost stays with the data center" sub="Federal law, December 2026" o={on(f, pass)} />
		</PageShot>
	);
};

const COVERED = ['Georgia', 'Arizona', 'New Jersey', 'Ohio'] as const;
const Covered: React.FC = () => {
	const f = useFilm(L2);
	const at = span(L2, Y0);
	const onlyNew = at('only for new ones');
	const deals = at('already approved');
	const nothing = at('found nothing');
	const d = tween(f, L2, Y0, 0, 1, ease.drift);
	const cam: Cam = {from: [-3 + 6 * d, 13.6 - 2.2 * d, 12.2 - 0.6 * d], to: [1.1, 0, 2.4], fov: 38};
	return (
		<>
			<Stage {...cam}>
				<States look={(n) => {
					const c = COVERED.find((x) => x === n);
					if (!c) return {lift: 0, tone: 0.16, color: colors.keep};
					const t = tween(f, at(c) - 6, at(c) + 24, 0, 1, ease.arrive);
					return {lift: 0.7 * t, tone: 0.16 + 0.84 * t, color: colors.keep};
				}} />
			</Stage>
			{COVERED.map((c) => {
				const [x, y] = centreOf(c);
				const p = project(cam, [x + (c === 'New Jersey' ? 0.4 : 0), 0.8, y]);
				return <Label key={c} x={p.x} y={p.y - 18} size={32} weight={700} align={c === 'New Jersey' ? 'left' : 'center'} color={c === 'New Jersey' ? colors.keep : colors.ink} opacity={on(f, at(c) + 6)}>{c}</Label>;
			})}
			<Scrim />
			<Label x={96} y={800} size={50} weight={700} color={colors.marker} opacity={on(f, onlyNew)}>Only new data centers</Label>
			<Label x={96} y={868} size={50} weight={700} color={colors.marker} opacity={on(f, deals)}>Deals a state already approved can stand</Label>
			<Label x={96} y={936} size={50} weight={700} color={colors.marker} opacity={on(f, nothing)}>Nothing we found changes the auction</Label>
		</>
	);
};

const PHOENIX = {from: start('For homes, it was expected') - 4, to: start('Days later, one of the yes') - 6, pct: cues.within('ten and eleven', B1, L0).start};
const BESIDE = {from: start('But the argument was the same') - 4, to: start('A conservation group says') - 6, says: start('The utility says')};
const WASHINGTON = {from: L0, to: cues.within('new federal law', L0, L1).start - 10};
export const Rules: React.FC = () => (
	<AbsoluteFill style={{backgroundColor: colors.bg}}>
		<Sequence durationInFrames={L0 - B1}><Arizona /></Sequence>
		<Sequence from={PHOENIX.from - B1} durationInFrames={PHOENIX.to - PHOENIX.from}><MapPhoenix length={PHOENIX.to - PHOENIX.from} say={{at: PHOENIX.pct - PHOENIX.from, text: 'First estimate: 10% to 11%', size: 76, now: {at: PHOENIX.pct - PHOENIX.from + 68, text: 'Now: about 9.65%, the utility says'}}} /></Sequence>
		<Sequence from={BESIDE.from - B1} durationInFrames={BESIDE.to - BESIDE.from}><MapBesideHomes length={BESIDE.to - BESIDE.from} say={{at: BESIDE.says - BESIDE.from, text: 'Utility: they’ll pay what they cost', size: 76, color: colors.taker}} /></Sequence>
		<Sequence from={L0 - B1} durationInFrames={L2 - L0}><Law /></Sequence>
		<Sequence from={WASHINGTON.from - B1} durationInFrames={WASHINGTON.to - WASHINGTON.from}>
			<Photo file="ph_capitol_loc.jpg" w={3358} h={2720} from={{x: 0.5, y: 0.72, zoom: 1.02}} to={{x: 0.5, y: 0.42, zoom: 1.14}} length={WASHINGTON.to - WASHINGTON.from} place="U.S. Capitol" note="DEC 2008" credit="Carol M. Highsmith, Library of Congress" />
		</Sequence>
		<Sequence from={L2 - B1} durationInFrames={Y0 - L2}><Covered /></Sequence>
	</AbsoluteFill>
);

// ---- 5. Your bill, then New Jersey again (E33) ----
const J0 = start('Those New Jersey bills');
const C0 = start('Most of us think of that bill');
export const YOURS_FRAMES = C0 - Y0;

const Compare: React.FC = () => {
	const f = useFilm(Y0);
	const at = span(Y0, J0);
	const ready = useFontsReady();
	const find = at('price per');
	const last = at('last year');
	const same = at('used the same');
	const up = at('went up');
	const ask = at('ask your utility');
	const how = at('How much of this');
	const d = tween(f, Y0, J0, 0, 1, ease.drift);
	const second = tween(f, last - 50, last + 10, 0, 1, ease.arrive);
	const aside = tween(f, ask - 30, ask + 30, 0, 1, ease.camera);
	if (!ready) return null;
	return (
		<>
			<Stage from={[-2 + 3 * d - 2.4 * aside, 0.3, 11.6 - 1.7 * d + 2.6 * aside]} to={[-2.4 * aside + 2.4 * (1 - second), 0.1, 0]} fov={38} ground={false}>
				<HangingBill p={[-2.4 - 8 * (1 - second), 3, 0]} turn={0.1} swing={0.03 * Math.sin(f * 0.021)} look={{total: '$100', month: 'Same month, last year', supply: 0, torn: 0, ask: 0, kwh: '500 kWh', rate: '20¢', rateLit: on(f, last + 10), kwhLit: on(f, same)}} />
				<HangingBill p={[2.4, 3, 0]} turn={-0.1} swing={0.03 * Math.sin(f * 0.019 + 1)} look={{total: '$115', month: 'This month', supply: 0, torn: 0, ask: 0, kwh: '500 kWh', rate: '23¢', rateLit: on(f, find), kwhLit: on(f, same), rateUp: on(f, up)}} />
				<pointLight position={[0, 5, 6]} intensity={60} distance={24} color="#FFE8BF" />
			</Stage>
			<Tag x={96} y={40}>EXAMPLE FIGURES</Tag>
			<Label x={96} y={330} size={60} font="display" weight={900} color={colors.marker} opacity={on(f, how)}>Ask:</Label>
			<Label x={96} y={420} size={46} weight={700} color={colors.text} opacity={on(f, how)}>How much is for</Label>
			<Label x={96} y={478} size={46} weight={700} color={colors.text} opacity={on(f, how)}>power plants?</Label>
			<Label x={96} y={570} size={46} weight={700} color={colors.text} opacity={on(f, at('who are they for'))}>Who are they for?</Label>
		</>
	);
};

const Jersey: React.FC = () => {
	const f = useFilm(J0);
	const at = span(J0, C0);
	const {fps} = useVideoConfig();
	const ready = useFontsReady();
	const less = at('three dollars less');
	const still = at('twenty-four dollars');
	const d = tween(f, J0, C0, 0, 1, ease.drift);
	const third = physical(f, fps, less - 40, {damping: 14, stiffness: 120});
	if (!ready) return null;
	const flat = {supply: 0, torn: 0, ask: 0};
	const wide = tween(f, less - 80, less - 10, 0, 1, ease.camera);
	return (
		<>
			<Stage from={[-2.5 + 4 * d, 0.2, 13.4 + 1.4 * wide - 0.9 * tween(f, less + 20, C0, 0, 1, ease.drift)]} to={[-2.3 * (1 - wide), -0.75, 0]} fov={38} ground={false}>
				<HangingBill p={[-4.7, 3, 0]} turn={0.16} swing={0.03 * Math.sin(f * 0.02)} look={{total: '$156', month: 'Before June 1, 2025', ...flat}} />
				<HangingBill p={[0, 3, 0]} swing={0.03 * Math.sin(f * 0.02 + 1)} look={{total: '$183', month: 'From June 1, 2025', ...flat}} />
				<HangingBill p={[4.7, 3 + 9 * (1 - third), 0]} turn={-0.16} swing={0.03 * Math.sin(f * 0.02 + 2)} look={{total: '$180', month: 'From June 1, 2026', ...flat}} />
				<pointLight position={[0, 5, 8]} intensity={110} distance={30} color="#FFE8BF" />
			</Stage>
			<Label x={96} y={40} size={36} color={colors.text}>State estimates: PSE&amp;G average home, 650 kWh</Label>
			<Label x={960} y={890} size={110} font="display" weight={900} align="center" color={colors.charge} opacity={on(f, still)}>Still +$24 a month</Label>
		</>
	);
};

export const YourBill: React.FC = () => (
	<AbsoluteFill style={{backgroundColor: colors.bg}}>
		<Sequence durationInFrames={J0 - Y0}><Compare /></Sequence>
		<Sequence from={J0 - Y0} durationInFrames={C0 - J0}><Jersey /></Sequence>
	</AbsoluteFill>
);

// ---- 6. The close: the town, the hot day, the light that stays on; then the roof ----
const R0 = start('Next time, your home insurance');
const END = cues.total;
export const CLOSE_FRAMES = END + 40 + 600 - C0;
const Town2: React.FC = () => {
	const f = useFilm(C0);
	const at = span(C0, R0);
	const used = at('the power we used');
	const might = at('might need');
	const hot = at('hottest day');
	const who = at('who else');
	const day = tween(f, hot - 50, hot + 20, 0, 1, ease.camera) * (1 - tween(f, who - 70, who, 0, 1, ease.camera));
	const d = tween(f, C0, R0, 0, 1, ease.drift);
	const reveal = tween(f, who - 60, who + 30, 0, 1, ease.camera);
	return (
		<>
		<Stage from={[8 - 13 * d, 5.4 + 5 * reveal, 17 + 7 * reveal]} to={[0, 1, -4 * reveal]} fov={38} day={day} fog={[40, 110]}>
			<Station p={[0, 0, 0]} day={day} lamp={0.25 + 0.75 * on(f, might)} />
			<Town day={day} lit={(i) => on(f, used - 30 + i * 3)} />
			{([[-9, -14], [0.5, -15.5], [10, -14]] as const).map(([x, z]) => <DataCenter key={x} p={[x, 0, z]} size={[8, 3.6, 5]} day={day} />)}
		</Stage>
		<Tag x={96} y={64}>ILLUSTRATION</Tag>
		</>
	);
};
const Roof: React.FC = () => {
	const f = useFilm(R0);
	const at = span(R0, END + 60);
	const photo = at('a photo');
	const flash = f < photo ? 0 : tween(f, photo, photo + 16, 0.9, 0);
	const down = tween(f, R0 - 30, photo, 0, 1, ease.camera) + 0.09 * tween(f, photo - 30, END + 40, 0, 1, ease.drift);
	const e = 34 * (1 - on(f, photo - 24));
	const box = (h: 'left' | 'right', v: 'top' | 'bottom'): React.CSSProperties => ({position: 'absolute', [h]: 610 - e, [v]: 190 - e, width: 90, height: 90, [`border${h === 'left' ? 'Left' : 'Right'}`]: `6px solid ${colors.text}`, [`border${v === 'top' ? 'Top' : 'Bottom'}`]: `6px solid ${colors.text}`});
	return (
		<>
			<Stage from={[-9.5 + 3 * (1 - down), 22 - 12.5 * down, 1.7 + 6 * (1 - down)]} to={[-9.5, 0, 1.5]} fov={34} day={0.75}>
				<Town day={0.75} />
			</Stage>
			<div style={{opacity: on(f, photo - 30)}}>
				<div style={box('left', 'top')} /><div style={box('right', 'top')} /><div style={box('left', 'bottom')} /><div style={box('right', 'bottom')} />
			</div>
			<Tag x={96} y={64}>ILLUSTRATION</Tag>
			<AbsoluteFill style={{backgroundColor: '#FFFFFF', opacity: flash}} />
		</>
	);
};
const Outro: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Stage2 f={f}>
			<div style={{position: 'absolute', left: 0, right: 0, top: 96, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 36, opacity: on(f, 10)}}>
				<Mark size={120} />
				<div style={{fontFamily: fontStacks.display, fontWeight: 900, fontSize: 84, color: colors.text}}>{channel.name}</div>
			</div>
			<Label x={960} y={236} size={40} align="center" color={colors.sub} opacity={on(f, 24)}>{channel.tagline}</Label>
		</Stage2>
	);
};
/** The town at night stays behind the end cards; YouTube's own cards sit in the empty lower half. */
const Stage2: React.FC<{f: number; children: React.ReactNode}> = ({f, children}) => (
	<>
		<Stage from={[-5 + 0.012 * f, 10.4, 24]} to={[0, 6.6, 0]} fov={38} fog={[40, 110]}>
			<Station p={[0, 0, 0]} />
			<Town />
		</Stage>
		<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(11,28,23,0.85) 0%, rgba(11,28,23,0.55) 100%)'}} />
		{children}
	</>
);
export const Close: React.FC = () => (
	<AbsoluteFill style={{backgroundColor: colors.bg}}>
		<Sequence durationInFrames={R0 - C0}><Town2 /></Sequence>
		<Sequence from={R0 - C0} durationInFrames={END + 40 - R0}><Roof /></Sequence>
		<Sequence from={END + 40 - C0} durationInFrames={600}><Outro /></Sequence>
	</AbsoluteFill>
);
