import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import React, {useLayoutEffect, useMemo} from 'react';
import {random, useCurrentFrame, useVideoConfig} from 'remotion';
import * as THREE from 'three';
import {colors} from '../../../lib/remotion/brand';
import {Label, on, Tag} from '../../../lib/remotion/kit';
import {ease, physical, tween} from '../../../lib/remotion/motion';
import {Table} from '../../../lib/remotion/Table';
import {cues} from './cues';
import {LOTS, type Lot} from './lots';

// Hero shot: the neighbourhood's 80 lots, counted on the voice, then the lights of every lot that isn't in the 23 go out.
// Lots are the county's outlines to scale; the houses are simple stand-ins, so the frame says ILLUSTRATION.
// Claims: C15 (56 developer, 1 association, 80 in all), C17 (23).

const START = cues.sentence("We haven't seen the board's own list").from;
const END = cues.sentence('Now here\'s the line').from;
export const LOT_COUNT_FRAMES = END - START;
const at = (phrase: string, after?: string): number => cues.at(phrase, after) - START;
const CUE = {
	counted: at('and we counted'),
	one: at('One lot is listed'),
	rest: at('Twenty-three belong'),
	dev: at('fifty-six are listed'),
	devEnd: cues.end("developer's company", 'fifty-six are listed') - START,
};

const S = 0.1; // metres to scene units
const LIT = new THREE.Color('#FFD98A');
const UNLIT = new THREE.Color('#0A1512');
const WALL = new THREE.Color('#F3ECDA');
const WALL_DARK = new THREE.Color('#43594F');
const ROOF = new THREE.Color('#C4473D');
const ROOF_DARK = new THREE.Color('#33483F');
const GROUND = new THREE.Color('#1D7A59');
const GROUND_DARK = new THREE.Color('#17352B');
const GROUND_PAY = new THREE.Color('#D9B24A');

type Placed = {lot: Lot; x: number; z: number; turn: number; tile: THREE.BufferGeometry; order: number};

const place = (lot: Lot): Placed => {
	const pts = lot.p.map(([e, n]) => new THREE.Vector2(n * S, -e * S));
	let area = 0;
	let cx = 0;
	let cy = 0;
	let long = 0;
	let turn = 0;
	pts.forEach((a, i) => {
		const b = pts[(i + 1) % pts.length] ?? a;
		const k = a.x * b.y - b.x * a.y;
		area += k;
		cx += (a.x + b.x) * k;
		cy += (a.y + b.y) * k;
		const d = a.distanceTo(b);
		if (d > long) {
			long = d;
			turn = Math.atan2(b.y - a.y, b.x - a.x);
		}
	});
	const x = cx / (3 * area);
	const y = cy / (3 * area);
	// Each tile is drawn in a little from its boundary, so neighbours read as separate lots.
	const shape = new THREE.Shape(pts.map((p) => new THREE.Vector2(x + (p.x - x) * 0.93, y + (p.y - y) * 0.93)));
	const tile = new THREE.ExtrudeGeometry(shape, {depth: 0.08, bevelEnabled: false});
	tile.rotateX(-Math.PI / 2);
	return {lot, x, z: -y, turn, tile, order: (x + 16.5) / 33};
};

const roofGeometry = (): THREE.ExtrudeGeometry => {
	const s = new THREE.Shape();
	s.moveTo(-0.6, 0);
	s.lineTo(0, 0.5);
	s.lineTo(0.6, 0);
	s.lineTo(-0.6, 0);
	const g = new THREE.ExtrudeGeometry(s, {depth: 1.76, bevelEnabled: false});
	g.translate(0, 0, -0.88);
	return g;
};

const mix = (a: THREE.Color, b: THREE.Color, t: number): THREE.Color => a.clone().lerp(b, t);

/** Four lit windows: two on each long wall, one on each end wall. */
const PANES: ReadonlyArray<readonly [number, number, number]> = [
	[0.531, -0.42, Math.PI / 2],
	[0.531, 0.42, Math.PI / 2],
	[-0.531, -0.42, -Math.PI / 2],
	[-0.531, 0.42, -Math.PI / 2],
	[0, 0.811, 0],
	[0, -0.811, Math.PI],
];

const House: React.FC<{p: Placed; roof: THREE.BufferGeometry; rise: number; light: number; pay: number}> = ({p, roof, rise, light, pay}) => (
	<>
		<mesh geometry={p.tile} receiveShadow>
			<meshStandardMaterial color={mix(mix(GROUND_DARK, GROUND, light), GROUND_PAY, pay)} roughness={0.95} />
		</mesh>
		<group position={[p.x, 0.08 + pay * 0.12, p.z]} rotation={[0, p.turn + Math.PI / 2, 0]} scale={[1, Math.max(0.001, rise), 1]} visible={rise > 0.03}>
			<mesh position={[0, 0.36, 0]} castShadow receiveShadow>
				<boxGeometry args={[1.06, 0.72, 1.62]} />
				<meshStandardMaterial color={mix(WALL_DARK, WALL, light)} roughness={0.85} />
			</mesh>
			<mesh geometry={roof} position={[0, 0.7, 0]} castShadow>
				<meshStandardMaterial color={mix(ROOF_DARK, ROOF, light)} roughness={0.8} />
			</mesh>
			{PANES.map(([x, z, r]) => (
				<mesh key={`${x}${z}`} position={[x, 0.38, z]} rotation={[0, r, 0]}>
					<planeGeometry args={[0.38, 0.34]} />
					<meshBasicMaterial color={mix(UNLIT, LIT, light)} />
				</mesh>
			))}
		</group>
	</>
);

/** The whole neighbourhood stays in frame, right of the count column; the camera swings slowly round it. */
const Camera: React.FC<{t: number}> = ({t}) => {
	const camera = useThree((s) => s.camera);
	useLayoutEffect(() => {
		if (!(camera instanceof THREE.PerspectiveCamera)) return;
		const yaw = -0.17 + 0.3 * t;
		const d = 50 - 2 * t;
		const tilt = 0.96;
		camera.position.set(Math.sin(yaw) * Math.cos(tilt) * d, Math.sin(tilt) * d, Math.cos(yaw) * Math.cos(tilt) * d);
		camera.lookAt(0, 0, 0);
		camera.setViewOffset(1920, 1080, -285, 24, 1920, 1080);
	}, [camera, t]);
	return null;
};

const Row: React.FC<{y: number; n: number; text: string; color: string; o: number}> = ({y, n, text, color, o}) => (
	<>
		<Label x={96} y={y} size={112} color={color} weight={700} opacity={o} spacing={-2}>{n}</Label>
		<Label x={98} y={y + 118} size={36} color={colors.text} opacity={o}>{text}</Label>
	</>
);

export const LotCount: React.FC = () => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const placed = useMemo(() => LOTS.map(place), []);
	const roof = useMemo(roofGeometry, []);
	const sweep = Math.max(30, CUE.devEnd - CUE.dev);
	const count = (from: number, over: number, to: number): number => Math.round(tween(f, from, from + over, 0, to, ease.draw));

	return (
		<Table light={{x: 0.64, y: 0.47}}>
			<ThreeCanvas width={1920} height={1080} shadows camera={{fov: 34, near: 1, far: 120, position: [0, 38, 27]}} gl={{antialias: true, toneMapping: THREE.NoToneMapping}}>
				<Camera t={tween(f, 0, LOT_COUNT_FRAMES, 0, 1, ease.camera)} />
				<hemisphereLight args={['#CFE8DD', '#0B1C17', 1.15 - 0.35 * tween(f, CUE.dev, CUE.devEnd, 0, 1)]} />
				<directionalLight position={[-14, 20, 9]} intensity={2.1 - 0.7 * tween(f, CUE.dev, CUE.devEnd, 0, 1)} castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-22} shadow-camera-right={22} shadow-camera-top={22} shadow-camera-bottom={-22} shadow-camera-far={60} shadow-radius={5} shadow-normalBias={0.04} />
				{placed.map((p) => {
					const jitter = random(`lot-${p.lot.n}`);
					const rise = physical(f, fps, p.order * CUE.counted * 0.8 + jitter * 10);
					const outAt = p.lot.g === 'h' ? CUE.one + 14 : CUE.dev + (p.order * 0.8 + jitter * 0.2) * sweep;
					const light = p.lot.g === 'o' ? 1 : tween(f, outAt, outAt + 9, 1, 0);
					const pay = p.lot.g === 'o' ? on(f, CUE.rest + p.order * 40, 16) : 0;
					return <House key={p.lot.n} p={p} roof={roof} rise={rise} light={light} pay={pay} />;
				})}
			</ThreeCanvas>
			<Row y={72} n={count(CUE.counted - 6, 40, 80)} text="HOUSE LOTS" color={colors.text} o={on(f, CUE.counted - 6)} />
			<Row y={248} n={1} text="THE ASSOCIATION" color={colors.sub} o={on(f, CUE.one)} />
			<Row y={424} n={count(CUE.rest, 40, 23)} text="EVERYONE ELSE" color={colors.marker} o={on(f, CUE.rest)} />
			<Row y={600} n={count(CUE.dev, sweep, 56)} text="DEVELOPER'S COMPANY" color={colors.sub} o={on(f, CUE.dev)} />
			<Tag x={96} y={822}>HOUSES: ILLUSTRATION</Tag>
			{['Catawba County, NC,', 'property search, 23 DEC 2026', 'Lot outlines: NC OneMap'].map((t, i) => (
				<Label key={t} x={96} y={898 + i * 38} size={28} color={colors.sub} spacing={0}>{t}</Label>
			))}
		</Table>
	);
};
