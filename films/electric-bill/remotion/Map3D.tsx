import React, {useMemo} from 'react';
import * as THREE from 'three';
import {BRITAIN, type Ring, STATES} from './places';
import {mix, type V3} from './Set3D';

// The country as a raised map: each state is a slab that can lift and light. Great Britain stands alone, not to the same scale.

const slab = (rings: ReadonlyArray<Ring>, depth: number): THREE.ExtrudeGeometry => {
	const g = new THREE.ExtrudeGeometry(rings.map((r) => new THREE.Shape(r.map(([x, y]) => new THREE.Vector2(x, -y)))), {depth, bevelEnabled: false});
	g.rotateX(-Math.PI / 2);
	return g;
};

export type StateLook = {lift: number; tone: number; color: string};
const PLAIN: StateLook = {lift: 0, tone: 0, color: '#FFFFFF'};

const Slab: React.FC<{rings: ReadonlyArray<Ring>; look: StateLook; at?: V3}> = ({rings, look, at = [0, 0, 0]}) => {
	const geo = useMemo(() => slab(rings, 0.22), [rings]);
	const line = useMemo(() => new THREE.EdgesGeometry(geo, 40), [geo]);
	return (
		<group position={[at[0], at[1] + look.lift * 0.55, at[2]]}>
			<mesh geometry={geo} castShadow receiveShadow>
				<meshStandardMaterial color={mix('#1E4A3C', look.color, look.tone)} emissive={look.color} emissiveIntensity={0.12 * look.tone} roughness={0.85} />
			</mesh>
			<lineSegments geometry={line}>
				<lineBasicMaterial color={mix('#3F7160', '#FFFFFF', 0.55 * look.tone)} />
			</lineSegments>
		</group>
	);
};

export const States: React.FC<{look: (name: string) => StateLook | undefined}> = ({look}) => (
	<>
		{STATES.map(({n, r}) => (
			<Slab key={n} rings={r} look={look(n) ?? PLAIN} />
		))}
	</>
);
const RING: ReadonlyArray<Ring> = [BRITAIN];
export const Britain: React.FC<{look: StateLook; at: V3}> = ({look, at}) => <Slab rings={RING} look={look} at={at} />;

/** The middle of a state's largest piece. */
export const centreOf = (name: string): readonly [number, number] => {
	const s = STATES.find((x) => x.n === name);
	if (!s) throw new Error(`no state ${name}`);
	const r = [...s.r].sort((a, b) => b.length - a.length)[0] ?? [];
	const xs = r.map((p) => p[0]);
	const ys = r.map((p) => p[1]);
	return [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
};

/** States with some part in the grid operator's auction (E05: 13 states and D.C.); most are only partly inside it. */
export const AUCTION: readonly string[] = ['Delaware', 'Illinois', 'Indiana', 'Kentucky', 'Maryland', 'Michigan', 'New Jersey', 'North Carolina', 'Ohio', 'Pennsylvania', 'Tennessee', 'Virginia', 'West Virginia', 'District of Columbia'];
