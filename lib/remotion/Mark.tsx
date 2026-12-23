import React from 'react';
import {colors} from './brand';

/** The channel mark on a 1000×1000 field (same geometry as brand/build_art.py). `print` 0–1 feeds the paper down, `pull`
 * 0–1 marks the line and draws it out. */
export const Mark: React.FC<{size: number; print?: number; pull?: number}> = ({size, print = 1, pull = 1}) => {
	const x = 285;
	const y = 200;
	const w = 380;
	const h = 540;
	const step = w / 6;
	let d = `M${x},${y} L${x + w},${y} L${x + w},${y + h} `;
	for (let i = 0; i < 6; i++) d += `L${x + w - step * (i + 0.5)},${y + h + 40} L${x + w - step * (i + 1)},${y + h} `;
	d += 'Z';
	return (
		<svg width={size} height={size} viewBox="0 0 1000 1000" style={{overflow: 'visible'}}>
			<defs>
				<clipPath id="mark-slot">
					<rect x={0} y={y - 20} width={1000} height={760} />
				</clipPath>
			</defs>
			<g clipPath="url(#mark-slot)">
				<g transform={`translate(0 ${-(1 - print) * 640})`}>
					<path d={d} transform="translate(10 16)" fill="#000" opacity={0.22} />
					<path d={d} fill={colors.paper} />
					{[[300, 200], [390, 150], [600, 175]].map(([by, bw]) => (
						<g key={by} fill={colors.ink}>
							<rect x={x + 50} y={by} width={bw} height={34} rx={6} />
							<rect x={x + w - 92} y={by} width={42} height={34} rx={6} />
						</g>
					))}
					<rect x={x} y={470} width={Math.max(0, 112 * pull)} height={96} fill={colors.paper_edge} />
					<g transform={`translate(${-110 * (1 - pull)} 0)`}>
						<rect x={x + 118} y={482} width={w + 40 * pull} height={96} rx={10} fill="#000" opacity={0.22 * pull} />
						<rect x={x + 110} y={470} width={w + 40 * pull} height={96} rx={10} fill={colors.marker} opacity={Math.min(1, pull * 3)} />
						<rect x={x + 160} y={501} width={175} height={34} rx={6} fill={colors.ink} />
						<rect x={x + w + 18 + 32 * pull} y={501} width={42 + 25 * pull} height={34} rx={6} fill={colors.ink} />
					</g>
				</g>
			</g>
		</svg>
	);
};
