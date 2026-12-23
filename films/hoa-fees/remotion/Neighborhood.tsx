import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import React, {useEffect, useLayoutEffect, useMemo, useState} from 'react';
import {cancelRender, continueRender, delayRender, staticFile} from 'remotion';
import * as THREE from 'three';
import {colors} from '../../../lib/remotion/brand';
import {LOTS, type Lot} from './lots';

// The film's hero set: the 80 lots at their real outlines and scale, on the state's aerial photo (flown 10 MAR 2026).
// Scene units are 10 m; +x is north, +z is east. Every shot of the neighbourhood uses this one model.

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

export type Placed = {lot: Lot; x: number; z: number; turn: number; tile: THREE.BufferGeometry; order: number};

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

export type Look = {rise: number; light: number; pay: number; /** Height of the block of money standing on the lot, scene units. */ stack?: number};

/** Six lit windows: two on each long wall, one on each end wall. */
const PANES: ReadonlyArray<readonly [number, number, number]> = [
	[0.531, -0.42, Math.PI / 2],
	[0.531, 0.42, Math.PI / 2],
	[-0.531, -0.42, -Math.PI / 2],
	[-0.531, 0.42, -Math.PI / 2],
	[0, 0.811, 0],
	[0, -0.811, Math.PI],
];

const House: React.FC<{p: Placed; roof: THREE.BufferGeometry} & Look> = ({p, roof, rise, light, pay, stack = 0}) => (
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
		{stack > 0.001 ? (
			<mesh position={[p.x, 0.08 + stack / 2, p.z]} rotation={[0, p.turn + Math.PI / 2, 0]} castShadow receiveShadow>
				<boxGeometry args={[0.95, stack, 1.35]} />
				<meshStandardMaterial color={colors.marker} roughness={0.6} />
			</mesh>
		) : null}
	</>
);

/** The whole neighbourhood stays in frame, right of the count column; the camera swings slowly round it. */
export type View = {yaw: number; dist: number; tilt: number; x?: number; z?: number; shiftX?: number; shiftY?: number};
/** Frame size in px: the film's wide frame, or a Short's tall one. */
export type Frame = {w: number; h: number};
const WIDE: Frame = {w: 1920, h: 1080};
const Camera: React.FC<View & {frame: Frame}> = ({frame, yaw, dist: d, tilt, x = 0, z = 0, shiftX = -285, shiftY = 24}) => {
	const camera = useThree((s) => s.camera);
	useLayoutEffect(() => {
		if (!(camera instanceof THREE.PerspectiveCamera)) return;
		camera.position.set(x + Math.sin(yaw) * Math.cos(tilt) * d, Math.sin(tilt) * d, z + Math.cos(yaw) * Math.cos(tilt) * d);
		camera.lookAt(x, 0, z);
		camera.setViewOffset(frame.w, frame.h, shiftX, shiftY, frame.w, frame.h);
	}, [camera, frame, yaw, d, tilt, x, z, shiftX, shiftY]);
	return null;
};

/** Two crops of the same photo: 640 x 360 m sharp under the lots, 1920 x 1080 m around it so the ground never ends in frame. */
const useAerial = (file: string): THREE.Texture | null => {
	const [handle] = useState(() => delayRender(`aerial photo ${file}`));
	const [tex, setTex] = useState<THREE.Texture | null>(null);
	useEffect(() => {
		new THREE.TextureLoader()
			.loadAsync(staticFile(`films/hoa-fees/${file}`))
			.then((t) => {
				t.colorSpace = THREE.SRGBColorSpace;
				t.anisotropy = 16;
				setTex(t);
				requestAnimationFrame(() => requestAnimationFrame(() => continueRender(handle)));
			})
			.catch(cancelRender);
	}, [handle, file]);
	return tex;
};

// 12 x 12 tiles, not two triangles: at one exact camera angle the software renderer stretched the photo across a whole triangle
// for a single frame (4K master, frame 6168, 23 DEC 2026).
const groundGeometry = (k: number): THREE.BufferGeometry => {
	const tiles = 12;
	const pos: number[] = [];
	const uv: number[] = [];
	const index: number[] = [];
	for (let i = 0; i <= tiles; i++) {
		for (let j = 0; j <= tiles; j++) {
			// north runs down from 18 to -18, east up from -32 to 32; the photo's own u = east, v = north
			pos.push((18 - (36 * i) / tiles) * k, 0, (-32 + (64 * j) / tiles) * k);
			uv.push(j / tiles, 1 - i / tiles);
			if (i === tiles || j === tiles) continue;
			const a = i * (tiles + 1) + j;
			index.push(a, a + tiles + 1, a + 1, a + 1, a + tiles + 1, a + tiles + 2);
		}
	}
	const g = new THREE.BufferGeometry();
	g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
	g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
	g.setIndex(index);
	return g;
};

type NeighborhoodProps = {view: View; look: (p: Placed) => Look; /** 0-1 brightness of the photo. */ photo?: number; /** 0-1 daylight on the model. */ day?: number; /** Hide the model and show the photo alone. */ model?: boolean; frame?: Frame};

export const Neighborhood: React.FC<NeighborhoodProps> = ({view, look, photo = 0, day = 1, model = true, frame = WIDE}) => {
	const placed = useMemo(() => LOTS.map(place), []);
	const roof = useMemo(roofGeometry, []);
	const near = useMemo(() => groundGeometry(1), []);
	const wide = useMemo(() => groundGeometry(3), []);
	const nearTex = useAerial('aerial.jpg');
	const wideTex = useAerial('aerial_wide.jpg');
	const shade = new THREE.Color(photo, photo, photo);
	// The canvas mounts only with its textures in hand: a texture that arrives later is not always drawn before the frame is
	// captured (23 DEC 2026: one still in eight had no photo).
	if (!nearTex || !wideTex) return null;
	return (
		<ThreeCanvas width={frame.w} height={frame.h} shadows camera={{fov: 34, near: 0.5, far: 160, position: [0, 38, 27]}} gl={{antialias: true, toneMapping: THREE.NoToneMapping}}>
			<Camera frame={frame} {...view} />
			<hemisphereLight args={['#CFE8DD', '#0B1C17', 0.8 + 0.35 * day]} />
			<directionalLight position={[-14, 20, 9]} intensity={1.4 + 0.7 * day} castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-22} shadow-camera-right={22} shadow-camera-top={22} shadow-camera-bottom={-22} shadow-camera-far={60} shadow-radius={5} shadow-normalBias={0.04} />
			{photo > 0.002 ? (
				<>
					<mesh geometry={wide} position={[0, -0.12, 0]}>
						<meshBasicMaterial map={wideTex} color={shade} />
					</mesh>
					<mesh geometry={near} position={[0, -0.03, 0]}>
						<meshBasicMaterial map={nearTex} color={shade} />
					</mesh>
				</>
			) : null}
			{model ? placed.map((p) => <House key={p.lot.n} p={p} roof={roof} {...look(p)} />) : null}
		</ThreeCanvas>
	);
};
