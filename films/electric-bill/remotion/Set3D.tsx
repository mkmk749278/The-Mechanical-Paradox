import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import React, {useLayoutEffect, useMemo} from 'react';
import * as THREE from 'three';
import {colors} from '../../../lib/remotion/brand';

// The film's one set: a small town, its fire station and the big new neighbour. One unit is about 4 m.
// `day` runs from night (0) to a hot afternoon (1); every lamp and window follows it.

export type V3 = readonly [number, number, number];
const NIGHT = {sky: new THREE.Color('#0B1C17'), ground: new THREE.Color('#1D4A3B')};
const DAY = {sky: new THREE.Color('#F2B766'), ground: new THREE.Color('#A58A4B')};
export const mix = (a: THREE.Color | string, b: THREE.Color | string, t: number): THREE.Color => new THREE.Color(a).lerp(new THREE.Color(b), t);

const Aim: React.FC<{from: V3; to: V3; fov: number}> = ({from, to, fov}) => {
	const camera = useThree((s) => s.camera);
	const [a, b, c] = from;
	const [x, y, z] = to;
	useLayoutEffect(() => {
		if (!(camera instanceof THREE.PerspectiveCamera)) return;
		camera.fov = fov;
		camera.position.set(a, b, c);
		camera.lookAt(x, y, z);
		camera.updateProjectionMatrix();
	}, [camera, a, b, c, x, y, z, fov]);
	return null;
};

export const Stage: React.FC<{from: V3; to: V3; fov?: number; day?: number; fog?: readonly [number, number]; ground?: boolean; frame?: {w: number; h: number}; children: React.ReactNode}> = ({from, to, fov = 34, day = 0, fog = [30, 95], ground = true, frame = {w: 1920, h: 1080}, children}) => {
	const sky = mix(NIGHT.sky, DAY.sky, day);
	return (
		<ThreeCanvas width={frame.w} height={frame.h} shadows camera={{fov, near: 0.1, far: 200, position: [...from]}} gl={{antialias: true, toneMapping: THREE.NoToneMapping}}>
			<Aim from={from} to={to} fov={fov} />
			<color attach="background" args={[sky]} />
			<fog attach="fog" args={[sky, fog[0], fog[1]]} />
			<hemisphereLight args={[mix('#C4DDD3', '#FFE9C2', day), mix('#1A3A2F', '#6B5A2E', day), 1.15 + 0.5 * day]} />
			<directionalLight position={[-16, 22, 12]} color={mix('#E4EFEA', '#FFE2AE', day)} intensity={1.35 + 1 * day} castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-26} shadow-camera-right={26} shadow-camera-top={26} shadow-camera-bottom={-26} shadow-camera-far={80} shadow-radius={5} shadow-normalBias={0.04} />
			{ground ? <Ground day={day} /> : null}
			{children}
		</ThreeCanvas>
	);
};

/** Tiled, never two triangles (the glitch lesson of film 1). */
const Ground: React.FC<{day: number}> = ({day}) => (
	<mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
		<planeGeometry args={[260, 260, 26, 26]} />
		<meshStandardMaterial color={mix(NIGHT.ground, DAY.ground, day)} roughness={1} />
	</mesh>
);

const Box: React.FC<{p: V3; s: V3; c: THREE.Color | string; rough?: number; glow?: number}> = ({p, s, c, rough = 0.85, glow = 0}) => (
	<mesh position={[...p]} castShadow receiveShadow>
		<boxGeometry args={[...s]} />
		<meshStandardMaterial color={c} roughness={rough} emissive={c} emissiveIntensity={glow} />
	</mesh>
);

const LAMP = '#FFD98A';
const gable = (w: number, h: number, d: number): THREE.ExtrudeGeometry => {
	const s = new THREE.Shape();
	s.moveTo(-w / 2, 0);
	s.lineTo(0, h);
	s.lineTo(w / 2, 0);
	s.lineTo(-w / 2, 0);
	const g = new THREE.ExtrudeGeometry(s, {depth: d, bevelEnabled: false});
	g.translate(0, 0, -d / 2);
	return g;
};

export const House: React.FC<{p: V3; turn?: number; lit?: number; day?: number; tone?: string}> = ({p, turn = 0, lit = 1, day = 0, tone = '#F3ECDA'}) => {
	const roof = useMemo(() => gable(1.75, 0.75, 2.2), []);
	const wall = mix(mix(tone, '#29443A', 0.62), tone, Math.max(day, 0));
	return (
		<group position={[...p]} rotation={[0, turn, 0]}>
			<Box p={[0, 0.5, 0]} s={[1.5, 1, 2]} c={wall} />
			<mesh geometry={roof} position={[0, 0.98, 0]} castShadow>
				<meshStandardMaterial color={mix('#3E5A50', '#7D4B3C', day)} roughness={0.85} />
			</mesh>
			<Box p={[0.45, 1.5, -0.5]} s={[0.22, 0.6, 0.22]} c={mix('#33493F', '#8A5A48', day)} />
			{([[-0.4, 1.004], [0.4, 1.004], [-0.4, -1.004], [0.4, -1.004]] as const).map(([x, z]) => (
				<mesh key={`${x}${z}`} position={[x, 0.56, z]} rotation={[0, z > 0 ? 0 : Math.PI, 0]}>
					<planeGeometry args={[0.42, 0.42]} />
					<meshBasicMaterial color={mix('#0E211B', LAMP, lit * (1 - 0.75 * day))} />
				</mesh>
			))}
			{([-0.5, 0.5] as const).map((z) => (
				<mesh key={z} position={[0.755, 0.56, z]} rotation={[0, Math.PI / 2, 0]}>
					<planeGeometry args={[0.42, 0.42]} />
					<meshBasicMaterial color={mix('#0E211B', LAMP, lit * (1 - 0.75 * day))} />
				</mesh>
			))}
		</group>
	);
};

const Truck: React.FC<{p: V3; beacon: number}> = ({p, beacon}) => (
	<group position={[...p]}>
		<Box p={[0, 0.52, 0.95]} s={[0.82, 0.78, 0.72]} c="#E0473C" rough={0.45} glow={0.12} />
		<Box p={[0, 0.5, -0.25]} s={[0.82, 0.72, 1.6]} c="#C93B32" rough={0.45} glow={0.12} />
		<Box p={[0, 0.66, 1.315]} s={[0.68, 0.3, 0.02]} c="#BFE3F0" rough={0.2} glow={0.25} />
		<Box p={[0, 0.3, 1.32]} s={[0.84, 0.1, 0.05]} c="#E9E4D6" />
		<Box p={[0, 0.5, -0.25]} s={[0.84, 0.08, 1.6]} c="#F4EFE2" />
		<Box p={[0, 0.95, -0.25]} s={[0.3, 0.07, 1.9]} c="#D9D4C6" />
		{([-0.26, 0.26] as const).map((x) => (
			<React.Fragment key={x}>
				<mesh position={[x, 0.36, 1.33]}>
					<circleGeometry args={[0.065, 20]} />
					<meshBasicMaterial color="#FFF4D0" />
				</mesh>
				<Box p={[x, 0.96, 0.95]} s={[0.22, 0.1, 0.16]} c={mix('#5A1A16', '#FF6A5E', beacon)} glow={beacon} />
			</React.Fragment>
		))}
		{([[-0.42, 0.85], [0.42, 0.85], [-0.42, -0.7], [0.42, -0.7]] as const).map(([x, z]) => (
			<mesh key={`${x}${z}`} position={[x, 0.2, z]} rotation={[0, 0, Math.PI / 2]} castShadow>
				<cylinderGeometry args={[0.2, 0.2, 0.12, 24]} />
				<meshStandardMaterial color="#111816" roughness={0.9} />
			</mesh>
		))}
	</group>
);

/** Two bays and a watch tower. `open` lifts the doors, `lamp` lights the bays, `isNew` paints it fresh. */
export const Station: React.FC<{p: V3; turn?: number; scale?: number; open?: number; lamp?: number; beacon?: number; day?: number; brick?: string}> = ({p, turn = 0, scale = 1, open = 1, lamp = 1, beacon = 0, day = 0, brick = '#B4533F'}) => {
	const wall = mix(mix(brick, '#22322C', 0.45), brick, Math.max(day, lamp * 0.45));
	const trim = mix('#8F9A8F', '#F4EFE2', Math.max(day, 0.35));
	return (
		<group position={[...p]} rotation={[0, turn, 0]} scale={scale}>
			{/* shell: back, sides, middle pier, lintel, roof */}
			<Box p={[0, 1, -1.9]} s={[4, 2, 0.2]} c={wall} />
			<Box p={[-1.9, 1, 0]} s={[0.2, 2, 4]} c={wall} />
			<Box p={[1.9, 1, 0]} s={[0.2, 2, 4]} c={wall} />
			<Box p={[0, 1, 1.9]} s={[0.35, 2, 0.2]} c={wall} />
			<Box p={[0, 1.8, 1.9]} s={[4, 0.42, 0.22]} c={trim} />
			<Box p={[0, 2.06, 0]} s={[4.2, 0.14, 4.2]} c={trim} />
			{/* the tower */}
			<Box p={[2.65, 1.9, -0.9]} s={[1.2, 3.8, 1.2]} c={wall} />
			<Box p={[2.65, 3.86, -0.9]} s={[1.4, 0.14, 1.4]} c={trim} />
			<mesh position={[2.65, 3.2, -0.295]}>
				<circleGeometry args={[0.34, 40]} />
				<meshBasicMaterial color={mix('#33473F', '#FFF3D2', Math.max(lamp, day))} />
			</mesh>
			{/* lit inside: floor and back wall */}
			<mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
				<planeGeometry args={[3.6, 3.8, 6, 6]} />
				<meshBasicMaterial color={mix('#12211C', '#B98F4A', lamp)} />
			</mesh>
			<mesh position={[0, 0.95, -1.79]}>
				<planeGeometry args={[3.6, 1.86, 6, 4]} />
				<meshBasicMaterial color={mix('#0E1A16', '#E9BE6C', lamp)} />
			</mesh>
			<Truck p={[-0.95, 0.02, 0.15]} beacon={beacon} />
			<Truck p={[0.95, 0.02, 0.15]} beacon={beacon} />
			{([-0.95, 0.95] as const).map((x) => (
				<Box key={x} p={[x, 0.8 + open * 0.82, 1.9]} s={[1.52, Math.max(0.02, 1.6 * (1 - open)), 0.08]} c={mix('#6B2B24', '#E9E4D6', Math.max(0.25, day))} />
			))}
			{/* light spilling on the forecourt */}
			{lamp * open * (1 - day) > 0.02 ? (
				<mesh position={[0, 0.03, 3.3]} rotation={[-Math.PI / 2, 0, 0]}>
					<planeGeometry args={[3.7, 2.7, 6, 6]} />
					<meshBasicMaterial color={LAMP} transparent opacity={0.26 * lamp * open * (1 - day)} />
				</mesh>
			) : null}
			{lamp > 0.02 ? <pointLight position={[0, 1.3, 2.6]} color={LAMP} intensity={9 * lamp * (1 - day * 0.8)} distance={11} decay={1.8} /> : null}
		</group>
	);
};

/** A big windowless building. `built` 1 = there; 0 = only its outline, drawn at `ghost` opacity. */
export const DataCenter: React.FC<{p: V3; size?: V3; built?: number; rise?: number; ghost?: number; day?: number}> = ({p, size = [6, 2.4, 3.4], built = 1, rise = 1, ghost = 0, day = 0}) => {
	const [w, h, d] = size;
	const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(w, h, d)), [w, h, d]);
	const slots = Math.floor(w / 0.42);
	return (
		<group position={[...p]} scale={[1, Math.max(0.001, rise), 1]}>
			{built > 0.01 ? (
				<>
					<mesh position={[0, h / 2, 0]} castShadow receiveShadow>
						<boxGeometry args={[w, h, d]} />
						<meshStandardMaterial color={mix('#3B6156', '#C9CCC2', day)} roughness={0.7} transparent={built < 0.99} opacity={built} />
					</mesh>
					{Array.from({length: slots}, (_, i) => (
						<mesh key={i} position={[-w / 2 + (w / slots) * (i + 0.5), h * 0.62, d / 2 + 0.012]}>
							<planeGeometry args={[0.13, h * 0.42]} />
							<meshBasicMaterial color={mix('#0E211B', colors.taker, built * (1 - 0.6 * day))} />
						</mesh>
					))}
					{Array.from({length: Math.floor(w / 1.4)}, (_, i) => (
						<Box key={i} p={[-w / 2 + 0.9 + i * 1.4, h + 0.18, 0]} s={[0.8, 0.36, d * 0.62]} c={mix('#3B5A50', '#A9ABA2', day)} />
					))}
				</>
			) : null}
			{ghost > 0.01 ? (
				<>
					<mesh position={[0, h / 2, 0]}>
						<boxGeometry args={[w, h, d]} />
						<meshBasicMaterial color={colors.taker} transparent opacity={0.1 * ghost} depthWrite={false} />
					</mesh>
					<lineSegments geometry={edges} position={[0, h / 2, 0]}>
						<lineBasicMaterial color={colors.taker} transparent opacity={ghost} />
					</lineSegments>
				</>
			) : null}
		</group>
	);
};

const strut = (a: THREE.Vector3, b: THREE.Vector3): {p: THREE.Vector3; q: THREE.Quaternion; l: number} => {
	const v = b.clone().sub(a);
	return {p: a.clone().add(b).multiplyScalar(0.5), q: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.clone().normalize()), l: v.length()};
};

/** A lattice pylon exactly `h` high to its top: the price, to scale. */
export const Pylon: React.FC<{p: V3; h: number; color?: string; glow?: number; opacity?: number}> = ({p, h, color = '#C9D8D0', glow = 0, opacity = 1}) => {
	const bars = useMemo(() => {
		const out: ReturnType<typeof strut>[] = [];
		const r = (y: number): number => 0.62 * (1 - y / h) ** 1.25 * Math.min(1, 0.35 + h / 9) + 0.09;
		const n = Math.max(2, Math.round(h / 0.95));
		const at = (c: number, y: number): THREE.Vector3 => new THREE.Vector3((c === 0 || c === 3 ? -1 : 1) * r(y), y, (c < 2 ? -1 : 1) * r(y));
		for (let i = 0; i < n; i++) {
			const y0 = (h * i) / n;
			const y1 = (h * (i + 1)) / n;
			for (let c = 0; c < 4; c++) {
				const e = (c + 1) % 4;
				out.push(strut(at(c, y0), at(c, y1)), strut(at(c, y0), at(e, y1)), strut(at(c, y1), at(e, y1)));
			}
		}
		for (const [k, w] of [[0.94, 0.75], [0.78, 1.15]] as const) out.push(strut(new THREE.Vector3(0, h * k, -w), new THREE.Vector3(0, h * k, w)));
		return out;
	}, [h]);
	if (h < 0.05) return null;
	return (
		<group position={[...p]}>
			{bars.map((b, i) => (
				<mesh key={i} position={b.p} quaternion={b.q} castShadow>
					<cylinderGeometry args={[0.032, 0.032, b.l, 6]} />
					<meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.18 + glow} roughness={0.6} transparent={opacity < 1} opacity={opacity} />
				</mesh>
			))}
		</group>
	);
};

/** A hanging wire between two points, `lit` 0-1 along its length. */
export const Wire: React.FC<{a: V3; b: V3; sag?: number; lit?: number; color?: string; r?: number}> = ({a, b, sag = 0.8, lit = 0, color = colors.marker, r = 0.022}) => {
	const [ax, ay, az] = a;
	const [bx, by, bz] = b;
	const curve = useMemo(() => new THREE.QuadraticBezierCurve3(new THREE.Vector3(ax, ay, az), new THREE.Vector3((ax + bx) / 2, (ay + by) / 2 - sag * 2, (az + bz) / 2), new THREE.Vector3(bx, by, bz)), [ax, ay, az, bx, by, bz, sag]);
	const dull = useMemo(() => new THREE.TubeGeometry(curve, 28, r, 6), [curve, r]);
	const n = Math.round(lit * 28);
	const hot = useMemo(() => {
		if (n < 1) return null;
		const pts = curve.getPoints(28).slice(0, n + 1);
		return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n * 2, r * 1.9, 6);
	}, [curve, n, r]);
	return (
		<>
			<mesh geometry={dull}>
				<meshBasicMaterial color="#5E7A70" />
			</mesh>
			{hot ? (
				<mesh geometry={hot}>
					<meshBasicMaterial color={color} />
				</mesh>
			) : null}
		</>
	);
};

const HOMES: ReadonlyArray<readonly [number, number, number]> = [
	[-9.5, 1.5, 0.1], [-6.2, 2.4, -0.15], [-10.5, -3.2, 0.2], [-7, -2.4, 0], [-3.6, -4.2, 0.3], [-11.5, 6.4, -0.1], [-8, 7, 0.15],
	[7.2, 2.2, -0.2], [10.4, 1.2, 0.1], [7.6, -3, 0.15], [11, -3.6, -0.1], [8.4, 6.8, 0.05], [12, 6, -0.2], [-13.8, 0.6, 0], [4.4, -6, 0.1], [0.4, -6.6, -0.1], [-6, -7.4, 0.2], [14.2, -0.4, 0],
];
const TONES = ['#F3ECDA', '#E7D9BE', '#DCE4DC', '#EFD9C8'] as const;

/** The town round the station: 18 houses and a street. */
export const Town: React.FC<{lit?: (i: number) => number; day?: number}> = ({lit = () => 1, day = 0}) => (
	<>
		<mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 4.9]} receiveShadow>
			<planeGeometry args={[70, 1.7, 35, 1]} />
			<meshStandardMaterial color={mix('#1B2B26', '#6F6A5C', day)} roughness={1} />
		</mesh>
		{HOMES.map(([x, z, turn], i) => (
			<House key={i} p={[x, 0, z]} turn={turn} lit={lit(i)} day={day} tone={TONES[i % TONES.length]} />
		))}
	</>
);
