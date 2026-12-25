import React from 'react';
import {colors} from '../../../lib/remotion/brand';
import {Label} from '../../../lib/remotion/kit';
import {type Cam, project} from './project';
import {Pylon, Wire} from './Set3D';

// The hero: the auction price in this utility's own zone, year by year, as pylons true to scale. One unit of height is $40.
// Dollars per megawatt-day, from the grid operator's auction reports (claims E42, E43, E52).

export const YEARS = [
	{y: '2021', price: 204.29},
	{y: '2022', price: 97.86},
	{y: '2023', price: 49.49},
	{y: '2024', price: 53.6},
	{y: '2025', price: 269.92},
	{y: '2026', price: 329.17},
	{y: '2027', price: 333.44},
	{y: '2028', price: 325},
	{y: '2029', price: 337.83},
] as const;
export const GAP = 3.1;
export const xOf = (i: number): number => (i - 4) * GAP;
export const hOf = (i: number): number => (YEARS[i]?.price ?? 0) / 40;

export const PylonRow: React.FC<{show: (i: number) => number; color?: (i: number) => string; /** 0-1: half of the rise from 2024 to 2025, shaded. */ half?: number; /** 0-1: the other half, outlined in grey. */ rest?: number; /** 0-1: the cap plate on a pylon's top. */ cap?: (i: number) => number}> = ({show, color = () => '#C9D8D0', half = 0, rest = 0, cap = () => 0}) => (
	<>
		{YEARS.map(({y}, i) => {
			const h = hOf(i) * show(i);
			const next = i < YEARS.length - 1 ? hOf(i + 1) * show(i + 1) : 0;
			return (
				<React.Fragment key={y}>
					{show(i) > 0.002 ? (
						<group scale={[1, show(i), 1]} position={[xOf(i), 0, 0]}>
							<Pylon p={[0, 0, 0]} h={hOf(i)} color={color(i)} glow={0.12} />
						</group>
					) : null}
					{next > 0.05 && h > 0.05 ? ([-1, 1] as const).map((s) => <Wire key={s} a={[xOf(i), h * 0.78, s * 1.15]} b={[xOf(i + 1), next * 0.78, s * 1.15]} sag={0.28} />) : null}
					{cap(i) > 0.01 ? (
						<mesh position={[xOf(i), hOf(i) + 0.12, 0]} scale={[cap(i), 1, 1]}>
							<boxGeometry args={[2.3, 0.12, 2.3]} />
							<meshBasicMaterial color={colors.charge} />
						</mesh>
					) : null}
					{half > 0.01 && i === 4 ? (
						<>
							<mesh position={[xOf(i), hOf(3) + ((hOf(i) - hOf(3)) * half) / 4, 0]}>
								<boxGeometry args={[1.7, ((hOf(i) - hOf(3)) * half) / 2, 0.04]} />
								<meshBasicMaterial color={colors.taker} transparent opacity={0.5} />
							</mesh>
							{rest > 0.01 ? (
								<mesh position={[xOf(i), hOf(3) + (hOf(i) - hOf(3)) * (0.5 + rest / 4), 0]}>
									<boxGeometry args={[1.7, ((hOf(i) - hOf(3)) * rest) / 2, 0.04]} />
									<meshBasicMaterial color="#C9D8D0" transparent opacity={0.22} />
								</mesh>
							) : null}
							<mesh position={[xOf(3.5), hOf(3), 0]}>
								<boxGeometry args={[GAP + 1.8, 0.05, 0.05]} />
								<meshBasicMaterial color="#FFFFFF" transparent opacity={half} />
							</mesh>
						</>
					) : null}
				</React.Fragment>
			);
		})}
	</>
);

/** Price above, year below, for the pylons with `o(i)` above zero. */
export const PylonLabels: React.FC<{cam: Cam; o: (i: number) => number; color?: (i: number) => string; size?: number}> = ({cam, o, color = () => colors.text, size = 48}) => (
	<>
		{YEARS.map(({y, price}, i) => {
			if (o(i) < 0.01) return null;
			const top = project(cam, [xOf(i), hOf(i) + 0.35, 0]);
			const foot = project(cam, [xOf(i), 0, 1.6]);
			return (
				<React.Fragment key={y}>
					<Label x={top.x} y={top.y - size * 1.25} size={size} font="display" weight={900} align="center" color={color(i)} opacity={o(i)}>{`$${Math.round(price)}`}</Label>
					<Label x={foot.x} y={foot.y + 14} size={36} align="center" color={colors.text} opacity={o(i)}>{y}</Label>
				</React.Fragment>
			);
		})}
	</>
);
