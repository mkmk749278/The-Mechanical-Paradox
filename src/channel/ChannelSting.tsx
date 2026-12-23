import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {channel, colors} from '../../lib/remotion/brand';
import {fontStacks} from '../../lib/remotion/fonts';
import {Mark} from '../../lib/remotion/Mark';
import {ease, physical, tween} from '../../lib/remotion/motion';
import type {SfxCue} from '../../lib/remotion/sfx';
import {Table} from '../../lib/remotion/Table';

// The outro (PLAYBOOK §6.6): the only place the name appears in a film. The bill prints, one line is marked and drawn out,
// the name lands. With an end screen the group moves to the left half and the right half stays clear for YouTube's cards.

export const STING_FRAMES = 240;
const MOVE = 200;
const MOVE_FRAMES = 50;
const HOLD = 360; // six clean seconds for the end-screen cards
export const OUTRO_FRAMES = MOVE + MOVE_FRAMES + HOLD;
const T = {print: 6, pull: 66, title: 84, tag: 108} as const;

export const stingCues: SfxCue[] = [
	{frame: T.print, sfx: 'typewriter', gainDb: -14},
	{frame: T.pull, sfx: 'pen_scratch', gainDb: -14},
	{frame: T.title, sfx: 'relay_click', gainDb: -12},
];

export const ChannelSting: React.FC<{endScreen?: boolean}> = ({endScreen = false}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const dur = endScreen ? OUTRO_FRAMES : STING_FRAMES;
	const print = tween(frame, T.print, T.print + 48, 0, 1, ease.arrive);
	const pull = physical(frame, fps, T.pull);
	const title = physical(frame, fps, T.title);
	const tag = tween(frame, T.tag, T.tag + 22, 0, 1, ease.draw);
	const m = endScreen ? physical(frame, fps, MOVE) : 0;
	const push = 1 + 0.03 * tween(frame, 0, dur, 0, 1);
	const fade = Math.min(tween(frame, 0, 14, 0, 1), tween(frame, dur - 18, dur, 1, 0, ease.leave));
	return (
		<AbsoluteFill style={{backgroundColor: colors.bg}}>
			<AbsoluteFill style={{opacity: fade}}>
				<Table light={{x: 0.5 - 0.24 * m, y: 0.42}}>
					<AbsoluteFill style={{transform: `translateX(${-450 * m}px) scale(${(1 - 0.42 * m) * push})`}}>
						<div style={{position: 'absolute', left: 960 - 330, top: 40}}>
							<Mark size={620} print={print} pull={pull} />
						</div>
						<div style={{position: 'absolute', top: 650, width: '100%', textAlign: 'center', fontFamily: fontStacks.display, fontWeight: 900, fontStretch: '112%', fontSize: 118, letterSpacing: -1.5, color: colors.text, opacity: Math.min(1, title * 1.4), transform: `translateY(${(1 - title) * 44}px)`}}>
							{channel.name}
						</div>
						<div style={{position: 'absolute', top: 818, width: '100%', display: 'flex', justifyContent: 'center'}}>
							<span style={{fontFamily: fontStacks.text, fontWeight: 600, fontSize: 52, color: colors.ink, background: colors.marker, padding: '8px 22px 12px', borderRadius: 6, clipPath: `inset(0 ${(1 - tag) * 100}% 0 0)`}}>{channel.tagline}</span>
						</div>
					</AbsoluteFill>
				</Table>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
