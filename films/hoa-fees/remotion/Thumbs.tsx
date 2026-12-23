import {ThreeCanvas} from '@remotion/three';
import React, {useEffect, useMemo, useState} from 'react';
import {AbsoluteFill, cancelRender, continueRender, delayRender} from 'remotion';
import * as THREE from 'three';
import {colors} from '../../../lib/remotion/brand';
import {fontStacks} from '../../../lib/remotion/fonts';
import {Table} from '../../../lib/remotion/Table';

// Three thumbnails for the HOA film (brief.md, Package). Every amount is a claims.csv row: $158 = C01, $2,500 = C04, 20% = C10.

type Row = {text: string; amount: string; marked?: boolean};
const ROWS: Row[] = [
	{text: 'HOA FEE', amount: '$158'},
	{text: 'HOA FEE', amount: '$1,250'},
	{text: 'HOA FEE', amount: '$2,500', marked: true},
];

/** The printed ribbon. v = 0 at the door, 1 at the camera, so the last row is the nearest and largest. */
const drawRibbon = (): HTMLCanvasElement => {
	const c = document.createElement('canvas');
	c.width = 1024;
	c.height = 3072;
	const g = c.getContext('2d');
	if (!g) throw new Error('no 2d context');
	g.fillStyle = colors.paper;
	g.fillRect(0, 0, c.width, c.height);
	const ys = [1130, 1610, 2330];
	const sizes = [250, 250, 300];
	ROWS.forEach((r, i) => {
		const y = ys[i] ?? 0;
		const s = sizes[i] ?? 150;
		if (r.marked) {
			g.fillStyle = colors.marker;
			g.fillRect(0, y - s * 1.3, c.width, s * 1.65);
		}
		g.fillStyle = colors.ink;
		g.font = `900 ${s}px ${fontStacks.display}`;
		g.textAlign = 'center';
		// The camera sees the paper at a low angle, so the figures are drawn taller than they read.
		g.save();
		g.translate(c.width / 2, y);
		g.scale(1, r.marked ? 1.35 : 1.2);
		g.fillText(r.amount, 0, 0, r.marked ? 850 : 640);
		g.restore();
		if (!r.marked) {
			g.fillStyle = colors.rule;
			g.fillRect(60, y + s * 0.5, c.width - 120, 8);
		}
	});
	return c;
};

const useRibbon = (): THREE.CanvasTexture | null => {
	const [handle] = useState(() => delayRender('ribbon texture'));
	const [tex, setTex] = useState<THREE.CanvasTexture | null>(null);
	useEffect(() => {
		document.fonts
			.load(`900 100px ${fontStacks.display}`)
			.then(() => {
				const t = new THREE.CanvasTexture(drawRibbon());
				t.colorSpace = THREE.SRGBColorSpace;
				t.anisotropy = 16;
				setTex(t);
				requestAnimationFrame(() => requestAnimationFrame(() => continueRender(handle)));
			})
			.catch(cancelRender);
	}, [handle]);
	return tex;
};

const ribbonGeometry = (): THREE.BufferGeometry => {
	const curve = new THREE.CatmullRomCurve3([
		new THREE.Vector3(0.0, 0.7, 0.9),
		new THREE.Vector3(0.0, 0.6, 1.3),
		new THREE.Vector3(-0.1, 0.14, 1.8),
		new THREE.Vector3(-0.6, 0.08, 2.5),
		new THREE.Vector3(-1.3, 0.25, 3.2),
		new THREE.Vector3(-1.75, 0.3, 4.1),
		new THREE.Vector3(-1.9, 0.25, 5.3),
	]);
	const n = 400;
	const across = 24;
	const pos: number[] = [];
	const uv: number[] = [];
	const idx: number[] = [];
	for (let i = 0; i <= n; i++) {
		const u = i / n;
		const p = curve.getPointAt(u);
		const t = curve.getTangentAt(u);
		// The rows stay close to square-on to the camera, so the figures read; the paper only leans into its bends.
		const side = new THREE.Vector3(0, 1, 0).cross(t).normalize().lerp(new THREE.Vector3(1, 0, 0), 0.72).normalize();
		const half = 0.36 + 1.0 * Math.min(1, u * 1.35);
		for (let k = 0; k <= across; k++) {
			const s = (k / across) * 2 - 1;
			pos.push(p.x + side.x * half * s, p.y, p.z + side.z * half * s);
			uv.push(k / across, 1 - u);
		}
		if (i === n) continue;
		for (let k = 0; k < across; k++) {
			const a = i * (across + 1) + k;
			const b = a + across + 1;
			idx.push(a, b, a + 1, a + 1, b, b + 1);
		}
	}
	const g = new THREE.BufferGeometry();
	g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
	g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
	g.setIndex(idx);
	g.computeVertexNormals();
	return g;
};

const roofShape = (): THREE.ExtrudeGeometry => {
	const s = new THREE.Shape();
	s.moveTo(-1.55, 0);
	s.lineTo(0, 1.15);
	s.lineTo(1.55, 0);
	s.lineTo(-1.55, 0);
	return new THREE.ExtrudeGeometry(s, {depth: 2.1, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 3});
};

const Window: React.FC<{x: number; y: number}> = ({x, y}) => (
	<group position={[x, y, 0.92]}>
		<mesh castShadow>
			<boxGeometry args={[0.56, 0.6, 0.06]} />
			<meshStandardMaterial color={colors.paper} roughness={0.7} />
		</mesh>
		<mesh position={[0, 0, 0.035]}>
			<planeGeometry args={[0.44, 0.48]} />
			<meshBasicMaterial color="#FFD98A" />
		</mesh>
		<mesh position={[0, 0, 0.045]}>
			<boxGeometry args={[0.04, 0.48, 0.02]} />
			<meshStandardMaterial color={colors.paper} />
		</mesh>
	</group>
);

const House: React.FC = () => {
	const roof = useMemo(roofShape, []);
	return (
		<group>
			<mesh position={[0, 0.8, 0]} castShadow receiveShadow>
				<boxGeometry args={[2.6, 1.6, 1.8]} />
				<meshStandardMaterial color="#F3ECDA" roughness={0.85} />
			</mesh>
			<mesh geometry={roof} position={[0, 1.58, -1.05]} castShadow>
				<meshStandardMaterial color="#C4473D" roughness={0.75} />
			</mesh>
			<mesh position={[0.85, 2.35, -0.3]} castShadow>
				<boxGeometry args={[0.32, 0.9, 0.32]} />
				<meshStandardMaterial color="#8E5A4A" roughness={0.9} />
			</mesh>
			<mesh position={[0, 0.58, 0.9]}>
				<boxGeometry args={[0.86, 1.16, 0.04]} />
				<meshStandardMaterial color="#2A1E18" roughness={1} />
			</mesh>
			<Window x={-0.88} y={0.88} />
			<Window x={0.88} y={0.88} />
		</group>
	);
};

const Scene: React.FC<{tex: THREE.CanvasTexture}> = ({tex}) => {
	const ribbon = useMemo(ribbonGeometry, []);
	return (
		<>
			<hemisphereLight args={['#FFFFFF', '#1F5B45', 1.3]} />
			<directionalLight position={[-4, 7, 6]} intensity={3} castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-6} shadow-camera-right={6} shadow-camera-top={6} shadow-camera-bottom={-6} shadow-radius={6} shadow-normalBias={0.05} />
			<mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
				<planeGeometry args={[60, 60]} />
				<shadowMaterial transparent opacity={0.42} />
			</mesh>
			<group position={[2.0, 0, 0]} scale={1.12}>
				<House />
				<mesh geometry={ribbon} castShadow receiveShadow>
					<meshStandardMaterial map={tex} side={THREE.DoubleSide} roughness={0.8} emissive="#FFFFFF" emissiveMap={tex} emissiveIntensity={0.02} />
				</mesh>
			</group>
		</>
	);
};

const Headline: React.FC<{children: React.ReactNode; size: number; style?: React.CSSProperties}> = ({children, size, style}) => (
	<div style={{position: 'absolute', fontFamily: fontStacks.display, fontWeight: 900, fontSize: size, lineHeight: 0.96, letterSpacing: '-0.02em', color: colors.text, textShadow: '0 8px 30px rgba(0,0,0,0.45)', ...style}}>{children}</div>
);

/** A: the bill that keeps coming out of the house. */
export const ThumbHouse: React.FC = () => {
	const tex = useRibbon();
	return (
		<Table light={{x: 0.62, y: 0.42}}>
			<AbsoluteFill style={{background: `radial-gradient(ellipse 60% 70% at 62% 42%, ${colors.keep}66, transparent 75%)`}} />
			<ThreeCanvas width={1920} height={1080} shadows camera={{fov: 36, position: [-0.5, 5.4, 10.2], near: 0.1, far: 100}} onCreated={({camera}) => camera.lookAt(0.25, 1.05, 1.6)} gl={{antialias: true, toneMapping: THREE.NoToneMapping}}>
				{tex ? <Scene tex={tex} /> : null}
			</ThreeCanvas>
			<Headline size={232} style={{left: 80, top: 90}}>NO<br />LIMIT?</Headline>
		</Table>
	);
};

/** B: the cap with an asterisk. Set as a typeset card, not as a copy of the recorded page. */
export const ThumbCap: React.FC = () => (
	<Table light={{x: 0.5, y: 0.45}}>
		<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
			<div style={{position: 'relative', width: 1500, height: 840, background: `linear-gradient(180deg,#FFFFFF,${colors.paper} 40%)`, transform: 'rotate(-3deg)', boxShadow: '0 50px 90px rgba(0,0,0,0.5)', color: colors.ink}}>
				<div style={{position: 'absolute', left: 90, top: 64, fontFamily: fontStacks.display, fontWeight: 900, fontSize: 118}}>HOA FEE LIMIT</div>
				<div style={{position: 'absolute', left: 80, top: 190, fontFamily: fontStacks.display, fontWeight: 900, fontSize: 460, lineHeight: 1, letterSpacing: '-0.04em'}}>20%</div>
				<div style={{position: 'absolute', left: 1085, top: 165, fontFamily: fontStacks.display, fontWeight: 900, fontSize: 420, lineHeight: 1, color: colors.charge}}>*</div>
				<div style={{position: 'absolute', left: -50, right: 220, bottom: 66, height: 140, background: colors.marker, boxShadow: '0 18px 30px rgba(0,0,0,0.25)', display: 'flex', alignItems: 'center', paddingLeft: 140, fontFamily: fontStacks.mono, fontWeight: 700, fontSize: 104}}>* NOT YET</div>
			</div>
		</AbsoluteFill>
	</Table>
);

/** C: the two amounts, one bill. */
export const ThumbJump: React.FC = () => (
	<Table light={{x: 0.45, y: 0.5}}>
		<div style={{position: 'absolute', left: 150, top: -40, width: 1180, height: 1200, background: `linear-gradient(180deg,#FFFFFF,${colors.paper} 40%)`, transform: 'rotate(2deg)', boxShadow: '0 50px 90px rgba(0,0,0,0.5)'}} />
		<div style={{position: 'absolute', left: 215, top: 110, whiteSpace: 'nowrap', fontFamily: fontStacks.display, fontWeight: 900, fontSize: 104, letterSpacing: '-0.02em', color: colors.ink, transform: 'rotate(2deg)'}}>MONTHLY HOA FEE</div>
		<div style={{position: 'absolute', left: 230, top: 280, fontFamily: fontStacks.display, fontWeight: 900, fontSize: 240, color: colors.ink, transform: 'rotate(2deg)'}}>$158</div>
		<div style={{position: 'absolute', left: 205, top: 414, width: 680, height: 30, borderRadius: 6, background: colors.charge, transform: 'rotate(-5deg)'}} />
		<div style={{position: 'absolute', left: 230, top: 610, width: 1560, height: 350, background: colors.marker, transform: 'rotate(-2deg)', boxShadow: '0 40px 70px rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', paddingLeft: 60, fontFamily: fontStacks.display, fontWeight: 900, fontSize: 380, letterSpacing: '-0.04em', color: colors.ink}}>
			$2,500
			<span style={{position: 'absolute', right: 24, top: -18, fontSize: 300, lineHeight: 1, color: colors.charge}}>*</span>
		</div>
	</Table>
);
