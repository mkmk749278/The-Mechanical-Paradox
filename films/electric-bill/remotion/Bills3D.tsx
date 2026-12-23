import React, {useEffect, useMemo} from 'react';
import * as THREE from 'three';
import {colors} from '../../../lib/remotion/brand';
import {type Ink, write} from '../../hoa-fees/remotion/Paper3D';

// A hanging bill: a long sheet on a clip, gently curved, printed from code. No utility's name, logo or layout.

export const PAGE = {w: 1000, h: 1500};
export type BillLook = {total: string; month: string; supply: number; /** 0-1 the tear across the supply line. */ torn: number; ask: number; kwh?: string; /** 0-1: CAPACITY printed inside the supply line. */ inside?: number; /** The price per kWh, in place of the greyed tax row. */ rate?: string; rateLit?: number; kwhLit?: number; rateUp?: number};

const paint = (g: Ink, l: BillLook): void => {
	g.fillStyle = colors.paper;
	g.fillRect(0, 0, PAGE.w, PAGE.h);
	write(g, 'ELECTRIC BILL', 80, 150, {size: 84, font: 'display'});
	write(g, l.month, 80, 225, {size: 46, weight: 500, color: '#4B5B53'});
	g.fillStyle = colors.ink;
	g.fillRect(80, 262, 840, 5);
	const lit = (t: number | undefined, y: number): void => {
		if (!t) return;
		g.fillStyle = `rgba(255,210,63,${0.95 * t})`;
		g.fillRect(56, y, 888 * t, 92);
	};
	lit(l.kwhLit, 288);
	write(g, 'Electricity used', 80, 350, {size: 46, weight: 500});
	write(g, l.kwh ?? '650 kWh', 920, 350, {size: 54, align: 'right'});
	const row = (label: string, y: number): void => {
		write(g, label, 80, y, {size: 46, weight: 500, color: '#4B5B53'});
		g.fillStyle = '#D3CBB6';
		g.fillRect(560, y - 32, 360, 34);
	};
	row('Delivery', 480);
	if (l.supply > 0) {
		g.fillStyle = `rgba(255,210,63,${0.95 * l.supply})`;
		g.fillRect(56, 556, 888 * l.supply, 92);
	}
	write(g, 'Supply', 80, 620, {size: 56});
	if (l.ask > 0) {
		g.globalAlpha = l.ask;
		write(g, '?', 900, 636, {size: 96, font: 'display', align: 'right', color: '#B3261E'});
		g.globalAlpha = 1;
	} else if (l.inside) {
		g.globalAlpha = l.inside;
		write(g, '+ capacity', 920, 618, {size: 52, align: 'right', color: '#B3261E'});
		g.globalAlpha = 1;
	} else {
		g.fillStyle = '#D3CBB6';
		g.fillRect(560, 588, 360, 34);
	}
	if (l.rate) {
		lit(l.rateLit, 686);
		write(g, 'Price per kWh', 80, 750, {size: 46, weight: 500});
		write(g, l.rate, 920, 756, {size: 72, align: 'right', color: l.rateUp ? '#B3261E' : colors.ink});
	} else row('Taxes and other', 750);
	g.fillStyle = colors.ink;
	g.fillRect(80, 850, 840, 5);
	write(g, 'TOTAL', 80, 985, {size: 64});
	write(g, l.total, 925, 1010, {size: 190, font: 'display', align: 'right'});
	for (let i = 0; i < 6; i++) {
		g.fillStyle = '#DED6C2';
		g.fillRect(80, 1130 + i * 48, i % 3 === 2 ? 460 : 820, 16);
	}
};

const bend = (w: number, h: number, curl: number): THREE.PlaneGeometry => {
	const g = new THREE.PlaneGeometry(w, h, 10, 44);
	const p = g.getAttribute('position');
	for (let i = 0; i < p.count; i++) {
		const u = p.getY(i) / h; // 0 at the middle
		p.setZ(i, curl * (Math.cos((u + 0.5) * Math.PI * 1.15) * 0.2 + (0.5 - u) ** 3 * 0.32));
	}
	g.computeVertexNormals();
	return g;
};

/** Pinned at its top edge at `p`; swings about that edge by `swing` (rad) and turns by `turn`. */
export const HangingBill: React.FC<{p: readonly [number, number, number]; look: BillLook; swing?: number; turn?: number; curl?: number; scale?: number}> = ({p, look, swing = 0, turn = 0, curl = 1, scale = 1}) => {
	const state = JSON.stringify(look);
	const tex = useMemo(() => {
		const c = document.createElement('canvas');
		c.width = PAGE.w;
		c.height = PAGE.h;
		const g = c.getContext('2d');
		if (!g) throw new Error('no 2d context');
		paint(g, look);
		if (look.torn > 0) {
			// a ragged opening under the supply line, showing the dark behind it
			g.globalCompositeOperation = 'destination-out';
			g.beginPath();
			const end = 40 + 900 * look.torn;
			g.moveTo(PAGE.w, 668);
			for (let x = PAGE.w; x >= PAGE.w - end; x -= 22) g.lineTo(x, 668 + Math.sin(x * 0.11) * 7 + Math.sin(x * 0.37) * 5);
			for (let x = PAGE.w - end; x <= PAGE.w; x += 22) g.lineTo(x, 676 + ((x - (PAGE.w - end)) / end) * 46 + Math.sin(x * 0.17) * 8 + Math.sin(x * 0.43) * 5);
			g.closePath();
			g.fill();
		}
		const t = new THREE.CanvasTexture(c);
		t.colorSpace = THREE.SRGBColorSpace;
		t.anisotropy = 16;
		return t;
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [state]);
	useEffect(() => () => tex.dispose(), [tex]);
	const geo = useMemo(() => bend(4, 6, curl), [curl]);
	return (
		<group position={[...p]} rotation={[swing, turn, 0]} scale={scale}>
			<mesh geometry={geo} position={[0, -3, 0]} castShadow receiveShadow>
				<meshStandardMaterial map={tex} side={THREE.DoubleSide} roughness={0.9} alphaTest={0.5} emissive="#FFFFFF" emissiveMap={tex} emissiveIntensity={0.16} />
			</mesh>
			<mesh position={[0, 0.02, 0.05]} castShadow>
				<boxGeometry args={[1.1, 0.34, 0.22]} />
				<meshStandardMaterial color="#1E2A26" roughness={0.35} metalness={0.4} />
			</mesh>
		</group>
	);
};
