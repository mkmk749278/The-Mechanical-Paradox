import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors} from '../../../lib/remotion/brand';
import {Label, on, Tag} from '../../../lib/remotion/kit';
import {ease, physical, shudder, tween} from '../../../lib/remotion/motion';
import {useFontsReady} from '../../hoa-fees/remotion/Paper3D';
import {HangingBill} from './Bills3D';
import {cues} from './cues';
import {MapJersey} from './Places3D';
import {Stage} from './Set3D';

// 0:00 to about 0:32: the two bills, the $27, the line that doesn't say why. Claims: E01, E02.

export const OPENING_FRAMES = cues.sentence('Think of a fire station').from;
const at = (s: string): number => cues.within(s, 0, OPENING_FRAMES).start;

export const Opening: React.FC = () => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const ready = useFontsReady();
	const first = at('hundred and fifty-six');
	const second = at('hundred and eighty-three');
	const nobody = at('Nobody left');
	const est = at("state's own estimates");
	const june = at('June first');
	const more = at('Twenty-seven dollars more');
	const main = at('main reason');
	const cap = at("It's called capacity");
	const didnt = at("It didn't say");
	const where = at('wherever you live');
	const homes = {from: at('for an average home') - 6, to: more - 14};
	const drop = physical(f, fps, second - 46, {damping: 13, stiffness: 120});
	const intoSupply = tween(f, main - 30, cap + 10, 0, 1, ease.camera);
	const drift = tween(f, 0, OPENING_FRAMES, 0, 1, ease.drift);
	const pull = tween(f, where - 20, OPENING_FRAMES, 0, 1, ease.camera);
	const k = intoSupply;
	const from = [
		-2.0 + 2.0 * tween(f, first, second, 0, 1) + 0.9 * k + 0.7 * drift,
		0.35 - 0.1 * k,
		9.8 + 4.9 * tween(f, second - 60, second + 20, 0, 1) - 8.6 * k - 0.75 * tween(f, cap, where, 0, 1, ease.drift) + 1.1 * pull + 0.9 * tween(f, second + 20, main - 30, 0, 1, ease.drift),
	] as const;
	const to = [-2.35 + 2.35 * tween(f, first, second, 0, 1) + 1.1 * k, -0.45 * tween(f, second - 60, second + 20, 0, 1) + 0.95 * k, 0] as const;
	if (!ready) return null;
	return (
		<AbsoluteFill style={{backgroundColor: colors.bg}}>
			<Stage from={from} to={to} fov={36} fog={[16, 40]} ground={false}>
				<HangingBill p={[-2.4 - 4 * k, 3, 0]} turn={0.1} swing={shudder(f + 24, fps, 0, 0.09, 0.45, 0.35)} look={{total: '$156', month: 'Before June 1, 2025', supply: 0, torn: 0, ask: 0}} />
				<HangingBill p={[2.4, 3 + 9 * (1 - drop), 0]} turn={-0.1} swing={shudder(f, fps, second - 26, 0.12, 0.5, 0.5)}
					look={{total: '$183', month: 'From June 1, 2025', supply: tween(f, main - 10, main + 24, 0, 1, ease.draw), torn: Math.round(tween(f, main + 20, main + 70, 0, 1, ease.draw) * 40) / 40, ask: tween(f, didnt, didnt + 20, 0, 1)}} />
				<pointLight position={[0, 5, 6]} intensity={60} distance={24} color="#FFE8BF" />
			</Stage>
			{f > nobody - 10 && f < main ? (
				<>
					<Tag x={96} y={64} opacity={on(f, est) * (1 - on(f, main - 24))}>STATE ESTIMATES: PSE&amp;G AVERAGE HOME, 650 kWh</Tag>
					<Label x={960} y={872} size={130} font="display" weight={900} color={colors.charge} align="center" opacity={on(f, more, 14) * (1 - on(f, main - 24))}>+$27 a month</Label>
				</>
			) : null}
			<Label x={1824} y={76} size={30} align="right" color={colors.sub} opacity={on(f, june) * (1 - on(f, main - 24))}>N.J. utility board, 12 FEB 2025</Label>
			<Label x={110} y={420} size={124} font="display" weight={900} color={colors.marker} opacity={on(f, cap + 12, 12)}>Capacity</Label>
			<Label x={114} y={580} size={44} color={colors.text} opacity={on(f, at('biggest push'))}>&ldquo;the main driver&rdquo;</Label>
			<Label x={114} y={644} size={34} color={colors.sub} opacity={on(f, at('biggest push'))}>the state board&rsquo;s president</Label>
			<Sequence from={homes.from} durationInFrames={homes.to - homes.from}><MapJersey length={homes.to - homes.from} /></Sequence>
		</AbsoluteFill>
	);
};
