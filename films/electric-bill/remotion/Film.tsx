import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {FireStation, STATION_FRAMES} from './FireStation';
import {Answer, ANSWER_FRAMES, Close, CLOSE_FRAMES, Forecast, FORECAST_FRAMES, Money, MONEY_FRAMES, Rules, RULES_FRAMES, YourBill, YOURS_FRAMES} from './Later';
import {NEXT_DOOR_FRAMES, NextDoor, Price, PRICE_FRAMES, Where, WHERE_FRAMES, WHO_FRAMES, WhoMovedIn} from './Middle';
import {Opening, OPENING_FRAMES} from './Opening';

// The whole film, scene after scene. Each scene starts on the frame the one before it ends.

export const SCENES: ReadonlyArray<{name: string; frames: number; Scene: React.FC}> = [
	{name: 'Opening', frames: OPENING_FRAMES, Scene: Opening},
	{name: 'Station', frames: STATION_FRAMES, Scene: FireStation},
	{name: 'Where', frames: WHERE_FRAMES, Scene: Where},
	{name: 'NextDoor', frames: NEXT_DOOR_FRAMES, Scene: NextDoor},
	{name: 'Price', frames: PRICE_FRAMES, Scene: Price},
	{name: 'WhoMovedIn', frames: WHO_FRAMES, Scene: WhoMovedIn},
	{name: 'Forecast', frames: FORECAST_FRAMES, Scene: Forecast},
	{name: 'Answer', frames: ANSWER_FRAMES, Scene: Answer},
	{name: 'Money', frames: MONEY_FRAMES, Scene: Money},
	{name: 'Rules', frames: RULES_FRAMES, Scene: Rules},
	{name: 'YourBill', frames: YOURS_FRAMES, Scene: YourBill},
	{name: 'Close', frames: CLOSE_FRAMES, Scene: Close},
];
export const FILM_FRAMES = SCENES.reduce((s, c) => s + c.frames, 0);

export const Film: React.FC = () => (
	<>
		{SCENES.map(({name, frames, Scene}, i) => (
			<Sequence key={name} name={name} from={SCENES.slice(0, i).reduce((s, c) => s + c.frames, 0)} durationInFrames={frames}>
				<Scene />
			</Sequence>
		))}
		<Audio src={staticFile('films/electric-bill/vo_full.wav')} />
	</>
);
