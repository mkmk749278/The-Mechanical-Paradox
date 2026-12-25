import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {Label, on, Tag} from '../../../lib/remotion/kit';
import {ease, tween} from '../../../lib/remotion/motion';
import {cues} from './cues';
import {Stage, Station, Town} from './Set3D';

// The fire station: you pay for the crew to be there. Then the hottest afternoon of the year. Claim: E04 (an insurance policy).

const FROM = cues.sentence('Think of a fire station').from;
const TO = cues.sentence('So where is it on your bill').from;
export const STATION_FRAMES = TO - FROM;
const at = (s: string): number => cues.within(s, FROM, TO).start - FROM;

export const FireStation: React.FC = () => {
	const f = useCurrentFrame();
	const fire = at("there's a fire");
	const night = at('all night');
	const plants = at('for power plants');
	const hot = at('hottest afternoon');
	const day = tween(f, hot - 70, hot + 30, 0, 1, ease.camera);
	const swing = tween(f, 0, STATION_FRAMES, 0, 1, ease.drift);
	const back = tween(f, plants - 60, hot + 40, 0, 1, ease.camera);
	const from = [-5.5 + 12 * swing, 1.7 + 6.6 * back, 10.5 + 11 * back] as const;
	const beacon = f > fire && f < fire + 110 ? 0.5 + 0.5 * Math.sin((f - fire) * 0.28) : 0;
	return (
		<AbsoluteFill style={{backgroundColor: colors.bg}}>
			<Stage from={from} to={[0.3, 1.3 + 0.3 * back, 0]} fov={38} day={day}>
				<Station p={[0, 0, 0]} day={day} open={1} lamp={1} beacon={beacon} />
				<Town day={day} lit={(i) => (i % 3 === 0 ? 1 : 1 - 0.9 * tween(f, night - 30 + i * 3, night + i * 3, 0, 1))} />
			</Stage>
			<Tag x={96} y={64} opacity={on(f, 20)}>ILLUSTRATION</Tag>
			<Label x={96} y={880} size={92} font="display" weight={900} color={colors.marker} opacity={on(f, plants) * (1 - on(f, hot - 40))}>Capacity: paid to be ready</Label>
		</AbsoluteFill>
	);
};
