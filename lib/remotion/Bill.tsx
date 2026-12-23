import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {colors} from './brand';
import {fontStacks} from './fonts';
import {ease, physical, tween} from './motion';

// The hero object (PLAYBOOK §8.1): a bill that itemises itself. It prints line by line; a line can be marked and drawn out
// past the paper's edge, which is the channel's mark in motion. An amount on screen is a claim, so a line with an amount
// must name its claims.csv row, or 'EXAMPLE' and then the bill prints EXAMPLE FIGURES on its own foot.

export type BillLine = {
	item: string;
	/** Text as printed, for example '$135.00'. Omit it for a line with no figure. */
	amount?: string;
	/** claims.csv row id, or 'EXAMPLE'. Required with an amount. */
	source?: string;
	/** Frame the line prints. */
	at: number;
	/** Frame the line is marked and drawn out. */
	pull?: number;
	/** Frame it slides back in (it stays marked). */
	back?: number;
};

type BillProps = {title: string; lines: BillLine[]; width?: number; size?: number; total?: BillLine; pullBy?: number};

const zigzag = (teeth: number, depth: number): string => {
	const pts = ['0 0', '100% 0', `100% calc(100% - ${depth}px)`];
	for (let i = 0; i < teeth; i++) {
		pts.push(`${100 - ((i + 0.5) * 100) / teeth}% 100%`, `${100 - ((i + 1) * 100) / teeth}% calc(100% - ${depth}px)`);
	}
	return `polygon(${pts.join(', ')})`;
};

const check = (l: BillLine): void => {
	if (l.amount !== undefined && !l.source) throw new Error(`bill line "${l.item}" shows ${l.amount} with no source`);
};

const Row: React.FC<{l: BillLine; size: number; pullBy: number; bold?: boolean}> = ({l, size, pullBy, bold}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	check(l);
	const printed = tween(frame, l.at, l.at + 14, 0, 1, ease.draw);
	const marked = l.pull === undefined ? 0 : tween(frame, l.pull, l.pull + 14, 0, 1, ease.draw);
	const out = l.pull === undefined ? 0 : physical(frame, fps, l.pull + 8) - (l.back === undefined ? 0 : physical(frame, fps, l.back));
	return (
		<div style={{position: 'relative', height: size * 2, zIndex: out > 0.01 ? 2 : 1}}>
			<div style={{position: 'absolute', inset: 0, background: colors.paper_edge, opacity: Math.min(1, out * 3)}} />
			<div
				style={{
					position: 'absolute',
					inset: 0,
					display: 'flex',
					alignItems: 'center',
					padding: `0 ${size * 0.8}px`,
					transform: `translate(${out * pullBy}px, ${-out * 4}px)`,
					boxShadow: `0 ${out * 14}px ${out * 26}px rgba(0,0,0,${0.32 * Math.max(0, out)})`,
					background: `linear-gradient(90deg, ${colors.marker} ${marked * 100}%, transparent ${marked * 100}%)`,
					clipPath: out > 0.01 ? undefined : `inset(0 ${(1 - printed) * 100}% 0 0)`,
					fontWeight: bold ? 700 : 500,
				}}
			>
				<span>{l.item}</span>
				<span style={{flex: 1, borderBottom: `3px dotted ${colors.rule}`, margin: `${size * 0.6}px ${size * 0.5}px 0`}} />
				<span>{l.amount ?? ''}</span>
			</div>
		</div>
	);
};

/** Place it with a wrapper; it sizes itself from its lines. */
export const Bill: React.FC<BillProps> = ({title, lines, total, width = 860, size = 38, pullBy = 150}) => {
	const example = [...lines, ...(total ? [total] : [])].some((l) => l.source === 'EXAMPLE');
	const depth = size * 0.62;
	return (
		<div style={{position: 'relative', width, color: colors.ink, fontFamily: fontStacks.mono, fontSize: size, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap', filter: 'drop-shadow(0 34px 44px rgba(0,0,0,0.42))'}}>
			<div style={{position: 'absolute', inset: 0, background: `linear-gradient(180deg, #FFFFFF 0%, ${colors.paper} 30%, ${colors.paper} 100%)`, clipPath: zigzag(18, depth)}} />
			<div style={{position: 'relative', padding: `${size * 1.1}px 0 ${size * 1.7}px`}}>
				<div style={{margin: `0 ${size * 0.8}px ${size * 0.5}px`, paddingBottom: size * 0.5, borderBottom: `4px solid ${colors.ink}`, fontWeight: 700}}>{title}</div>
				{lines.map((l) => (
					<Row key={l.item} l={l} size={size} pullBy={pullBy} />
				))}
				{total ? (
					<div style={{marginTop: size * 0.3, borderTop: `4px solid ${colors.ink}`}}>
						<Row l={total} size={size} pullBy={pullBy} bold />
					</div>
				) : null}
				{example ? <div style={{margin: `${size * 0.5}px ${size * 0.8}px 0`, fontSize: Math.max(36, size * 0.8), fontWeight: 700}}>EXAMPLE FIGURES</div> : null}
			</div>
		</div>
	);
};
