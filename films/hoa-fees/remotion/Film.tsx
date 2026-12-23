import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {Closing, CLOSING_FRAMES} from './Closing';
import {EXEMPT_FRAMES, ExemptPage} from './ExemptPage';
import {FEE_SUM_FRAMES, FeeSum} from './FeeSum';
import {Limit, LIMIT_FRAMES} from './Limit';
import {LOT_COUNT_FRAMES, LotCount} from './LotCount';
import {Opening, OPENING_FRAMES} from './Opening';
import {PLACE_FRAMES, PlaceIntro} from './PlaceIntro';
import {SECOND_LINE_FRAMES, SecondLine} from './SecondLine';
import {Split, SPLIT_FRAMES} from './Split';
import {States, STATES_FRAMES} from './States';
import {WHY_BIG_FRAMES, WhyBig} from './WhyBig';

// The whole film, scene after scene, on the measured voice. Each scene starts on the frame the one before it ends.

const SCENES: ReadonlyArray<{name: string; frames: number; Scene: React.FC}> = [
	{name: 'Opening', frames: OPENING_FRAMES, Scene: Opening},
	{name: 'Place', frames: PLACE_FRAMES, Scene: PlaceIntro},
	{name: 'Fee and sum', frames: FEE_SUM_FRAMES, Scene: FeeSum},
	{name: 'Lot count', frames: LOT_COUNT_FRAMES, Scene: LotCount},
	{name: 'Exempt', frames: EXEMPT_FRAMES, Scene: ExemptPage},
	{name: 'Second line', frames: SECOND_LINE_FRAMES, Scene: SecondLine},
	{name: 'Split', frames: SPLIT_FRAMES, Scene: Split},
	{name: 'Why so big', frames: WHY_BIG_FRAMES, Scene: WhyBig},
	{name: 'Limit', frames: LIMIT_FRAMES, Scene: Limit},
	{name: 'Vote and states', frames: STATES_FRAMES, Scene: States},
	{name: 'Closing', frames: CLOSING_FRAMES, Scene: Closing},
];
export const FILM_FRAMES = SCENES.reduce((s, c) => s + c.frames, 0);

export const Film: React.FC = () => (
	<>
		{SCENES.map(({name, frames, Scene}, i) => (
			<Sequence key={name} name={name} from={SCENES.slice(0, i).reduce((s, c) => s + c.frames, 0)} durationInFrames={frames}>
				<Scene />
			</Sequence>
		))}
		<Audio src={staticFile('films/hoa-fees/vo_full.wav')} />
	</>
);
