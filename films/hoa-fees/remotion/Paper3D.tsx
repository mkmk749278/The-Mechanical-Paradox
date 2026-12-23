import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import React, {useEffect, useLayoutEffect, useMemo, useState} from 'react';
import {cancelRender, continueRender, delayRender, staticFile} from 'remotion';
import * as THREE from 'three';
import {colors} from '../../../lib/remotion/brand';
import {fontStacks} from '../../../lib/remotion/fonts';

// Paper on the table in 3D: a printed sheet that is drawn from code, and a stack of the real document's pages.

export const SHEET = {w: 1400, h: 1700};
export type Ink = CanvasRenderingContext2D;

export type TextStyle = {size: number; color?: string; align?: CanvasTextAlign; font?: 'mono' | 'display'; weight?: number; max?: number};
export const write = (g: Ink, text: string, x: number, y: number, {size, color = colors.ink, align = 'left', font = 'mono', weight = 700, max}: TextStyle): void => {
	g.fillStyle = color;
	g.textAlign = align;
	g.font = `${font === 'display' ? 900 : weight} ${size}px ${font === 'display' ? fontStacks.display : fontStacks.mono}`;
	g.fillText(text, x, y, max);
};
/** Print from left to right: everything `draw` paints is clipped at `t` of the sheet's width. */
export const printed = (g: Ink, t: number, draw: () => void): void => {
	if (t <= 0) return;
	g.save();
	g.beginPath();
	g.rect(0, 0, SHEET.w * t, SHEET.h);
	g.clip();
	draw();
	g.restore();
};

export const useFontsReady = (): boolean => {
	const [handle] = useState(() => delayRender('fonts for the printed sheet'));
	const [ready, setReady] = useState(false);
	useEffect(() => {
		Promise.all([document.fonts.load(`900 100px ${fontStacks.display}`), document.fonts.load(`700 100px ${fontStacks.mono}`), document.fonts.load(`500 100px ${fontStacks.mono}`)])
			.then(() => {
				setReady(true);
				requestAnimationFrame(() => requestAnimationFrame(() => continueRender(handle)));
			})
			.catch(cancelRender);
	}, [handle]);
	return ready;
};

export const usePhoto = (file: string): THREE.Texture | null => {
	const [handle] = useState(() => delayRender(`texture ${file}`));
	const [tex, setTex] = useState<THREE.Texture | null>(null);
	useEffect(() => {
		new THREE.TextureLoader()
			.loadAsync(staticFile(file))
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

/** A sheet 5.6 x 6.8 units lying on the table, its far edge curling up. `state` must change whenever `draw` would paint something new. */
export const Sheet: React.FC<{draw: (g: Ink) => void; state: string; position?: [number, number, number]; turn?: number}> = ({draw, state, position = [0, 0, 0], turn = 0}) => {
	const tex = useMemo(() => {
		const c = document.createElement('canvas');
		c.width = SHEET.w;
		c.height = SHEET.h;
		const g = c.getContext('2d');
		if (!g) throw new Error('no 2d context');
		g.fillStyle = colors.paper;
		g.fillRect(0, 0, c.width, c.height);
		draw(g);
		const t = new THREE.CanvasTexture(c);
		t.colorSpace = THREE.SRGBColorSpace;
		t.anisotropy = 16;
		return t;
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [state]);
	useEffect(() => () => tex.dispose(), [tex]);
	const geo = useMemo(() => {
		const g = new THREE.PlaneGeometry(5.6, 6.8, 12, 60);
		g.rotateX(-Math.PI / 2);
		const p = g.getAttribute('position');
		for (let i = 0; i < p.count; i++) {
			const z = p.getZ(i);
			const far = Math.max(0, (-z - 2.2) / 1.2);
			const near = Math.max(0, (z - 2.6) / 0.8);
			p.setY(i, 0.03 + 0.26 * far * far + 0.1 * near * near);
		}
		g.computeVertexNormals();
		return g;
	}, []);
	return (
		<mesh geometry={geo} position={position} rotation={[0, turn, 0]} castShadow receiveShadow>
			<meshStandardMaterial map={tex} side={THREE.DoubleSide} roughness={0.85} />
		</mesh>
	);
};

type Shot = {from: readonly [number, number, number]; to: readonly [number, number, number]};
const Aim: React.FC<Shot> = ({from, to}) => {
	const camera = useThree((s) => s.camera);
	const [a, b, c] = from;
	const [x, y, z] = to;
	useLayoutEffect(() => {
		camera.position.set(a, b, c);
		camera.lookAt(x, y, z);
	}, [camera, a, b, c, x, y, z]);
	return null;
};

/** The table top under one lamp. */
export const Desk3D: React.FC<{shot: Shot; width?: number; height?: number; children: React.ReactNode}> = ({shot, width = 1920, height = 1080, children}) => (
	<ThreeCanvas width={width} height={height} shadows camera={{fov: 34, near: 0.1, far: 80, position: [0, 8, 6]}} gl={{antialias: true, toneMapping: THREE.NoToneMapping}}>
		<Aim {...shot} />
		<hemisphereLight args={['#FFFFFF', '#1F5B45', 1.7]} />
		<directionalLight position={[-5, 9, 1]} intensity={1.9} castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-7} shadow-camera-right={7} shadow-camera-top={7} shadow-camera-bottom={-7} shadow-radius={7} shadow-normalBias={0.03} />
		<mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
			<planeGeometry args={[60, 60]} />
			<shadowMaterial transparent opacity={0.45} />
		</mesh>
		{children}
	</ThreeCanvas>
);
