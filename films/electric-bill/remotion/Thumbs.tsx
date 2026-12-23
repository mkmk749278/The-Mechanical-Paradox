import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {fontStacks} from '../../../lib/remotion/fonts';
import {Label} from '../../../lib/remotion/kit';
import {useFontsReady} from '../../hoa-fees/remotion/Paper3D';
import {HangingBill} from './Bills3D';
import {Stage} from './Set3D';

// The three thumbnails. The first is the film's own set; the other two are Gemini's pictures, cropped, with our small line.

const Source: React.FC<{children: React.ReactNode}> = ({children}) => (
	<div style={{position: 'absolute', left: 0, bottom: 0, padding: '12px 22px 14px 40px', background: 'rgba(11,28,23,0.9)', fontFamily: fontStacks.mono, fontSize: 36, fontWeight: 700, color: colors.text}}>{children}</div>
);

export const ThumbBills: React.FC = () => {
	const ready = useFontsReady();
	if (!ready) return null;
	return (
		<AbsoluteFill style={{backgroundColor: colors.bg}}>
			<Stage from={[0, 0.45, 8.35]} to={[0, 0.45, 0]} fov={36} ground={false}>
				<HangingBill p={[-2.45, 3, 0]} turn={0.12} look={{total: '$156', month: 'Before June 1', supply: 0, torn: 0, ask: 0}} />
				<HangingBill p={[2.45, 3, 0]} turn={-0.12} look={{total: '$183', month: 'After June 1', supply: 1, torn: 1, ask: 1}} />
				<pointLight position={[0, 4, 7]} intensity={95} distance={26} color="#FFE8BF" />
			</Stage>
			<div style={{position: 'absolute', left: 960, top: 872, transform: 'translateX(-50%) rotate(-3deg)', background: '#D92B20', padding: '4px 44px 10px', fontFamily: fontStacks.display, fontWeight: 900, fontSize: 176, lineHeight: 1, color: '#FFFFFF', boxShadow: '0 24px 60px rgba(0,0,0,0.6)'}}>+$27</div>
			<Source>PSE&amp;G, state estimates</Source>
		</AbsoluteFill>
	);
};

export const ThumbTown: React.FC = () => (
	<AbsoluteFill style={{backgroundColor: colors.bg}}>
		<Img src={staticFile('films/electric-bill/th_town.jpg')} style={{position: 'absolute', left: -110, top: -66, width: 2140}} />
	</AbsoluteFill>
);

export const ThumbPylons: React.FC = () => (
	<AbsoluteFill style={{backgroundColor: colors.bg}}>
		<Img src={staticFile('films/electric-bill/th_pylons.jpg')} style={{position: 'absolute', left: 0, top: 0, width: 2040}} />
		<Label x={90} y={90} size={74} font="display" weight={900} color={colors.text}>Same power.</Label>
		<Label x={90} y={176} size={74} font="display" weight={900} color={colors.text}>One year later.</Label>
		<Label x={92} y={282} size={36} color={colors.sub}>Auction price, New Jersey (PSE&amp;G)</Label>
	</AbsoluteFill>
);
