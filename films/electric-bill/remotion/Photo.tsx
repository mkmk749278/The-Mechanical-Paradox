import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Label, on} from '../../../lib/remotion/kit';
import {colors} from '../../../lib/remotion/brand';
import {ease, tween} from '../../../lib/remotion/motion';

type Look = {/** Centre of the view, 0-1 across and down the photo. */ x: number; y: number; zoom: number};

/** A real photo, unaltered apart from the crop, with a slow move from one framing to another. */
export const Photo: React.FC<{file: string; w: number; h: number; from: Look; to: Look; length: number; place: string; note?: string; credit: string}> = ({file, w, h, from, to, length, place, note, credit}) => {
	const f = useCurrentFrame();
	const t = tween(f, 0, length, 0, 1, ease.drift);
	const at = {x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t, zoom: from.zoom + (to.zoom - from.zoom) * t};
	const s = Math.max(1920 / w, 1080 / h) * at.zoom;
	const left = Math.min(0, Math.max(1920 - w * s, 960 - at.x * w * s));
	const top = Math.min(0, Math.max(1080 - h * s, 540 - at.y * h * s));
	return (
		<AbsoluteFill style={{backgroundColor: colors.bg}}>
			<Img src={staticFile(`films/electric-bill/${file}`)} style={{position: 'absolute', left: 0, top: 0, width: w, height: h, transformOrigin: '0 0', transform: `translate(${left}px, ${top}px) scale(${s})`}} />
			<AbsoluteFill style={{background: `linear-gradient(0deg, ${colors.bg} 4%, transparent 34%)`}} />
			<Label x={96} y={890} size={60} font="display" weight={900} color={colors.text} opacity={on(f, 4)}>{place}</Label>
			{note ? <Label x={98} y={972} size={38} color={colors.text} opacity={on(f, 10)}>{note}</Label> : null}
			<Label x={1824} y={984} size={28} align="right" color={colors.sub} spacing={0}>{credit}</Label>
		</AbsoluteFill>
	);
};
