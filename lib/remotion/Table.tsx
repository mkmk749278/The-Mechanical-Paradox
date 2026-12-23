import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {colors} from './brand';

// The canvas (PLAYBOOK §6.3): a dark table under one lamp. The lamp pools light on whatever the voice is talking about,
// so `light` moves with the subject. Never a flat colour, never a grid.

export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.06}) => {
	const seed = Math.floor(random(`grain-${Math.floor(useCurrentFrame() / 2)}`) * 1000);
	return (
		<AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'overlay', opacity}}>
			<svg width="100%" height="100%">
				<filter id={`g${seed}`}>
					<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={seed} stitchTiles="stitch" />
					<feColorMatrix type="saturate" values="0" />
				</filter>
				<rect width="100%" height="100%" filter={`url(#g${seed})`} />
			</svg>
		</AbsoluteFill>
	);
};

export const Table: React.FC<{light?: {x: number; y: number}; children?: React.ReactNode}> = ({light = {x: 0.5, y: 0.42}, children}) => (
	<AbsoluteFill style={{backgroundColor: colors.bg}}>
		<AbsoluteFill
			style={{background: `radial-gradient(ellipse 62% 74% at ${light.x * 100}% ${light.y * 100}%, ${colors.ledger} 0%, ${colors.bg_lift} 58%, ${colors.bg} 100%)`}}
		/>
		{children}
		<AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse 78% 76% at 50% 50%, transparent 58%, rgba(0,0,0,0.42) 100%)'}} />
		<Grain />
	</AbsoluteFill>
);
