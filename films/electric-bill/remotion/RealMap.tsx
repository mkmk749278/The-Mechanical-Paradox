import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import React, {useEffect, useLayoutEffect, useState} from 'react';
import {AbsoluteFill, cancelRender, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
import * as THREE from 'three';
import {colors} from '../../../lib/remotion/brand';
import {Label, on} from '../../../lib/remotion/kit';
import {ease, tween} from '../../../lib/remotion/motion';

// A real place in 3D: the government's aerial photo (USDA NAIP) laid over its laser-scanned heights (USGS 3DEP).
// Nothing is modelled by hand. `file`.jpg is the photo, `file`_z.png the heights: metres × 100 in the red and green bytes.

/** East, up and south of the middle of the map, in metres. */
type Point = readonly [number, number, number];
export type Flight = {from: readonly [eye: Point, aim: Point]; to: readonly [eye: Point, aim: Point]};

const HAZE = '#C9D3D0';
const WALL = new THREE.Color('#8F9490');

const load = (src: string): Promise<HTMLImageElement> => new Promise((ok, no) => {
	const i = new Image();
	i.onload = () => ok(i);
	i.onerror = () => no(new Error(`cannot load ${src}`));
	i.src = src;
});

const build = async (file: string, metres: number): Promise<{geometry: THREE.BufferGeometry; map: THREE.Texture}> => {
	const [photo, heights] = await Promise.all([load(staticFile(`films/electric-bill/${file}.jpg`)), load(staticFile(`films/electric-bill/${file}_z.png`))]);
	const n = heights.width;
	const canvas = document.createElement('canvas');
	canvas.width = canvas.height = n;
	const ctx = canvas.getContext('2d', {willReadFrequently: true});
	if (!ctx) throw new Error('no 2D canvas');
	ctx.drawImage(heights, 0, 0);
	const px = ctx.getImageData(0, 0, n, n).data;
	const z = (i: number, j: number): number => (px[4 * (j * n + i)] * 256 + px[4 * (j * n + i) + 1]) / 100;
	const step = metres / n;
	const position = new Float32Array(n * n * 3);
	const uv = new Float32Array(n * n * 2);
	const shade = new Float32Array(n * n * 3);
	for (let j = 0; j < n; j++) {
		for (let i = 0; i < n; i++) {
			const k = j * n + i;
			const h = z(i, j);
			position.set([(i + 0.5) * step - metres / 2, h, (j + 0.5) * step - metres / 2], 3 * k);
			uv.set([(i + 0.5) / n, 1 - (j + 0.5) / n], 2 * k);
			// the foot of a wall is darker, so buildings and trees stand off the ground
			let above = 0;
			for (const [a, b] of [[2, 0], [-2, 0], [0, 2], [0, -2]] as const) above = Math.max(above, z(Math.min(n - 1, Math.max(0, i + a)), Math.min(n - 1, Math.max(0, j + b))) - h);
			const s = 1 - 0.5 * Math.min(1, above / 8);
			shade.set([s, s, s], 3 * k);
		}
	}
	const index = new Uint32Array((n - 1) * (n - 1) * 6);
	let q = 0;
	for (let j = 0; j < n - 1; j++) {
		for (let i = 0; i < n - 1; i++) {
			const a = j * n + i;
			index.set([a, a + n, a + 1, a + 1, a + n, a + n + 1], q);
			q += 6;
		}
	}
	const geometry = new THREE.BufferGeometry();
	geometry.setAttribute('position', new THREE.BufferAttribute(position, 3));
	geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
	geometry.setAttribute('color', new THREE.BufferAttribute(shade, 3));
	geometry.setIndex(new THREE.BufferAttribute(index, 1));
	const map = new THREE.Texture(photo);
	map.colorSpace = THREE.SRGBColorSpace;
	map.anisotropy = 8;
	map.needsUpdate = true;
	return {geometry, map};
};

const Eye: React.FC<{at: Point; aim: Point}> = ({at, aim}) => {
	const camera = useThree((s) => s.camera);
	const [a, b, c] = at;
	const [x, y, z] = aim;
	useLayoutEffect(() => {
		camera.position.set(a, b, c);
		camera.lookAt(x, y, z);
		camera.updateProjectionMatrix();
	}, [camera, a, b, c, x, y, z]);
	return null;
};

const lerp = (a: Point, b: Point, t: number): Point => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

export const RealMap: React.FC<{file: string; metres: number; flight: Flight; length: number; place: string; note: string; /** A figure over the picture, on its frame. */ say?: {at: number; text: string; size?: number; color?: string; /** A newer figure that takes the first one's place. */ now?: {at: number; text: string}}}> = ({file, metres, flight, length, place, note, say}) => {
	const f = useCurrentFrame();
	const [handle] = useState(() => delayRender(`map ${file}`, {timeoutInMilliseconds: 120000}));
	const [land, setLand] = useState<{geometry: THREE.BufferGeometry; map: THREE.Texture} | null>(null);
	useEffect(() => {
		build(file, metres).then((l) => {
			setLand(l);
			requestAnimationFrame(() => requestAnimationFrame(() => continueRender(handle)));
		}).catch(cancelRender);
	}, [file, metres, handle]);
	const t = tween(f, 0, length, 0, 1, ease.drift);
	const eye = lerp(flight.from[0], flight.to[0], t);
	const aim = lerp(flight.from[1], flight.to[1], t);
	return (
		<AbsoluteFill style={{backgroundColor: colors.bg}}>
			{land ? (
				<ThreeCanvas width={1920} height={1080} camera={{fov: 36, near: 5, far: 4000, position: [...eye]}} gl={{antialias: true, toneMapping: THREE.NoToneMapping}}>
					<Eye at={eye} aim={aim} />
					<color attach="background" args={[HAZE]} />
					<fog attach="fog" args={[HAZE, metres * 0.45, metres * 1.15]} />
					<mesh geometry={land.geometry} frustumCulled={false}>
						<meshBasicMaterial map={land.map} vertexColors />
					</mesh>
					<mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
						<planeGeometry args={[metres * 6, metres * 6]} />
						<meshBasicMaterial color={WALL} />
					</mesh>
				</ThreeCanvas>
			) : null}
			<AbsoluteFill style={{background: `linear-gradient(0deg, ${colors.bg} ${say ? 20 : 4}%, transparent ${say ? 64 : 34}%)`}} />
			{say ? <Label x={96} y={750} size={say.size ?? 92} font="display" weight={900} color={say.color ?? colors.marker} opacity={on(f, say.at) * (say.now ? 1 - on(f, say.now.at) : 1)}>{say.text}</Label> : null}
			{say?.now ? <Label x={96} y={750} size={say.size ?? 92} font="display" weight={900} color={say.color ?? colors.marker} opacity={on(f, say.now.at)}>{say.now.text}</Label> : null}
			<Label x={96} y={890} size={60} font="display" weight={900} color={colors.text} opacity={on(f, 4)}>{place}</Label>
			<Label x={98} y={972} size={38} color={colors.text} opacity={on(f, 10)}>{note}</Label>
			<Label x={1824} y={984} size={28} align="right" color={colors.sub} spacing={0}>USDA aerial photo, USGS laser heights</Label>
		</AbsoluteFill>
	);
};
