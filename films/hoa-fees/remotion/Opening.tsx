import React, {useMemo} from 'react';
import {Img, random, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import * as THREE from 'three';
import {colors} from '../../../lib/remotion/brand';
import {Label, on, Tag} from '../../../lib/remotion/kit';
import {ease, physical, tween} from '../../../lib/remotion/motion';
import {Table} from '../../../lib/remotion/Table';
import {cues} from './cues';
import {Neighborhood} from './Neighborhood';
import {Desk3D, printed, Sheet, SHEET, useFontsReady, usePhoto, write} from './Paper3D';

// 0:00 to about 0:50: the bill, the 80 lots with 56 to one company, the line in the rules, then the long document behind any
// such fee. Claims: C04 ($2,500), C01 ($158), C15 (56 of 80), C12 (the line).

export const OPENING_FRAMES = cues.sentence('This is Magnolia Cove').from;
const CUT = {lots: cues.sentence('There are eighty house lots in this').from, names: cues.sentence('Call it an').from};
const within = (phrase: string, from = 0): number => cues.within(phrase, from, OPENING_FRAMES).start;

const BillShot: React.FC = () => {
	const f = useCurrentFrame();
	const ready = useFontsReady();
	const mortgage = within('mortgage');
	const fee = within("It's the");
	const ago = within('About five years ago');
	const old = within('hundred and fifty-eight');
	// The first frame already shows the figure: the opening never starts on an empty page.
	const p = {
		mort: tween(f, mortgage - 34, mortgage - 8, 0, 1),
		strike: tween(f, mortgage + 22, mortgage + 40, 0, 1, ease.draw),
		fee: tween(f, fee, fee + 26, 0, 1),
		mark: tween(f, fee + 16, fee + 60, 0, 1, ease.draw),
		ago: tween(f, ago, ago + 40, 0, 1),
		old: tween(f, old, old + 24, 0, 1),
	};
	const down = tween(f, ago - 20, ago + 70, 0, 1, ease.camera);
	const push = tween(f, 0, CUT.lots, 0, 1, ease.drift);
	const land = 1 - tween(f, -30, mortgage, 0, 1, ease.arrive); // already moving on frame 0
	return (
		<Table light={{x: 0.5, y: 0.48}}>
			{ready ? <Desk3D shot={{from: [-1.5 + 1.4 * push - 0.9 * land, 6.6 + 1.5 * land, 3.6 + 1.7 * down + 0.5 * land], to: [0.05, 0, -0.65 + 1.55 * down]}}>
				{(
					<Sheet
						turn={0.05 - 0.05 * push}
						state={Object.values(p).map((v) => v.toFixed(3)).join()}
						draw={(g) => {
							write(g, 'MONTHLY BILL', 90, 150, {size: 64});
							g.fillRect(90, 186, SHEET.w - 180, 8);
							printed(g, p.mort, () => write(g, 'MORTGAGE', 90, 390, {size: 130, font: 'display'}));
							if (p.strike > 0) {
								g.fillStyle = colors.charge;
								g.fillRect(70, 332, 850 * p.strike, 22);
							}
							printed(g, p.fee, () => write(g, 'HOA FEE', 90, 560, {size: 130, font: 'display'}));
							g.fillStyle = colors.marker;
							g.fillRect(50, 640, (SHEET.w - 100) * p.mark, 400);
							write(g, '$2,500', SHEET.w / 2, 960, {size: 370, font: 'display', align: 'center', max: 1230});
							write(g, 'A MONTH, FROM JANUARY 2027', SHEET.w / 2, 1130, {size: 60, align: 'center'});
							printed(g, p.ago, () => {
								g.fillStyle = colors.rule;
								g.fillRect(90, 1200, SHEET.w - 180, 6);
								write(g, 'ABOUT 5 YEARS AGO,', 90, 1330, {size: 60});
								write(g, 'ONE RESIDENT SAYS', 90, 1410, {size: 60});
							});
							printed(g, p.old, () => write(g, '$158', SHEET.w - 90, 1440, {size: 220, font: 'display', align: 'right'}));
						}}
					/>
				)}
			</Desk3D> : null}
			<Tag x={96} y={946}>ILLUSTRATION</Tag>
		</Table>
	);
};

const LotsShot: React.FC = () => {
	const f = useCurrentFrame() + CUT.lots;
	const {fps} = useVideoConfig();
	const eighty = within('eighty house lots');
	const guess = within('Guess how many');
	const fifty = within('Fifty-six');
	const rule = within("there's a line");
	const free = within("doesn't pay the");
	const t = tween(f, CUT.lots, CUT.names, 0, 1, ease.drift);
	const strip = physical(f, fps, rule);
	const n = f < fifty ? Math.round(tween(f, eighty, eighty + 40, 0, 80)) : Math.round(tween(f, fifty, fifty + 26, 0, 56));
	return (
		<Table>
			<Neighborhood
				view={{yaw: 0.75 - 0.62 * t, dist: 33 + 7 * t, tilt: 0.52 + 0.2 * t, shiftX: -250, shiftY: 60}}
				photo={0.55 - 0.25 * on(f, fifty, 40) - 0.14 * on(f, rule, 30)}
				day={1 - 0.6 * on(f, fifty, 40)}
				look={(p) => ({
					rise: physical(f, fps, CUT.lots - 14 + p.order * 60 + random(`open-${p.lot.n}`) * 12),
					light: p.lot.g === 'd' ? 1 - on(f, fifty + p.order * 22, 8) : 1,
					pay: 0,
				})}
			/>
			<div style={{position: 'absolute', inset: 0, background: `linear-gradient(90deg, ${colors.bg}F2 0%, ${colors.bg}B3 24%, ${colors.bg}00 48%)`}} />
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 210, background: `linear-gradient(0deg, ${colors.bg}F2 35%, transparent)`}} />
			<Label x={90} y={90} size={250} color={f < fifty ? colors.text : colors.marker} weight={700} spacing={-8} opacity={on(f, eighty)}>{f >= guess && f < fifty ? '?' : n}</Label>
			<Label x={98} y={370} size={48} color={colors.text} opacity={on(f, eighty)}>{f < guess ? 'HOUSE LOTS' : 'LISTED TO'}</Label>
			<Label x={98} y={430} size={48} color={colors.text} opacity={on(f, guess)}>ONE COMPANY</Label>
			<Label x={98} y={496} size={40} color={colors.sub} opacity={on(f, fifty + 20)}>of 80 house lots</Label>
			{/* The page's own line, cut from the scan and enlarged. */}
			<div style={{position: 'absolute', left: 96, top: 590, width: 1640, height: 200, overflow: 'hidden', background: '#FFFFFF', transform: `translateX(${(1 - strip) * -1700}px) rotate(-1.2deg)`, boxShadow: '0 40px 70px rgba(0,0,0,0.55)'}}>
				<Img src={staticFile('films/hoa-fees/decl_23.jpg')} style={{position: 'absolute', width: 1700 * 2.09, left: -430 * 2.09, top: -941 * 2.09}} />
				<div style={{position: 'absolute', left: 34, top: 40, height: 122, width: 1560 * tween(f, free, free + 50, 0, 1, ease.draw), background: colors.marker, mixBlendMode: 'multiply'}} />
			</div>
			<Label x={98} y={822} size={46} color={colors.text} weight={700} spacing={-0.5} opacity={on(f, rule + 16)}>On the list that&apos;s exempt. Declarant = the developer</Label>
			<Tag x={96} y={918}>HOUSES: ILLUSTRATION</Tag>
			<Label x={1824} y={984} size={32} color={colors.sub} align="right" spacing={0}>County property search, 23 DEC 2026 · NC OneMap · Book 3617, Page 359</Label>
		</Table>
	);
};

const PAGES = 45; // the recorded Declaration has 45 pages
const Pen: React.FC<{t: number}> = ({t}) => (
	<group position={[4.6 + (1 - t) * 6, 0.16, 0.3 + (1 - t) * 1.5]} rotation={[0, 0.5 + (1 - t) * 1.6, 0]}>
		<mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
			<cylinderGeometry args={[0.13, 0.13, 3.1, 28]} />
			<meshStandardMaterial color="#1B2B5A" roughness={0.3} metalness={0.2} />
		</mesh>
		<mesh position={[0, 0, -1.78]} rotation={[-Math.PI / 2, 0, 0]} castShadow>
			<coneGeometry args={[0.13, 0.46, 28]} />
			<meshStandardMaterial color="#C9B27A" roughness={0.25} metalness={0.8} />
		</mesh>
		<mesh position={[0.02, 0.15, 0.95]} castShadow>
			<boxGeometry args={[0.07, 0.05, 1.1]} />
			<meshStandardMaterial color="#C9B27A" roughness={0.25} metalness={0.8} />
		</mesh>
	</group>
);

const keyGeometry = (): THREE.ExtrudeGeometry => {
	const s = new THREE.Shape();
	s.absarc(0, 0, 0.55, 0.32, Math.PI * 2 - 0.32, false);
	s.lineTo(2.3, -0.17);
	s.lineTo(2.45, 0.02);
	s.lineTo(2.3, 0.17);
	[2.1, 1.85, 1.6, 1.35].forEach((x, i) => {
		s.lineTo(x, 0.17);
		s.lineTo(x - 0.09, i % 2 ? 0.02 : 0.06);
		s.lineTo(x - 0.18, 0.17);
	});
	s.closePath();
	const hole = new THREE.Path();
	hole.absarc(-0.22, 0, 0.17, 0, Math.PI * 2, true);
	s.holes.push(hole);
	return new THREE.ExtrudeGeometry(s, {depth: 0.07, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 3, curveSegments: 40});
};

const DocumentShot: React.FC = () => {
	const f = useCurrentFrame() + CUT.names;
	const {fps} = useVideoConfig();
	const ready = useFontsReady();
	const page = usePhoto('films/hoa-fees/decl_18.jpg');
	const key = useMemo(keyGeometry, []);
	const names = [
		{text: 'HOA FEE', at: CUT.names},
		{text: 'CONDO FEE', at: within('condo fee')},
		{text: 'SERVICE CHARGE', at: within('service charge')},
	];
	const now = names.reduce((k, n, i) => (f >= n.at ? i : k), 0);
	const name = names[now] ?? {text: '', at: 0};
	const mark = tween(f, name.at, name.at + 24, 0, 1, ease.draw);
	const long = within("there's a long document");
	const pen = physical(f, fps, within('with a pen'), {damping: 22});
	const keys = physical(f, fps, within('the keys almost'), {damping: 22});
	const open = within('So we opened');
	const sum = within('we did the sum');
	const away = tween(f, long - 30, long + 34, 0, 1, ease.camera);
	const into = tween(f, open, open + 80, 0, 1, ease.camera);
	const slow = tween(f, CUT.names, OPENING_FRAMES, 0, 1, ease.drift);
	const landed = Math.max(0, Math.min(PAGES - 2, Math.floor((f - long + 16 - 26) / 2.6)));
	return (
		<Table light={{x: 0.52, y: 0.5}}>
			{ready && page ? <Desk3D shot={{from: [1.6 - 2.6 * slow - 0.4 * into, 7.6 + 1.4 * away - 3.6 * into, 5 + 1.4 * away - 3.2 * into], to: [0.9 * away - 0.9 * into, 0.3, 0.1 - 0.5 * into]}}>
				{f < long + 40 ? (
					<Sheet
						position={[-11 * away, 0, 0]}
						state={`${now}-${mark.toFixed(3)}`}
						draw={(g) => {
							write(g, 'MONTHLY BILL', 90, 300, {size: 64});
							g.fillRect(90, 336, SHEET.w - 180, 8);
							g.fillStyle = colors.marker;
							g.fillRect(50, 660, (SHEET.w - 100) * mark, 330);
							printed(g, mark, () => write(g, name.text, SHEET.w / 2, 890, {size: 190, font: 'display', align: 'center', max: 1200}));
							g.fillStyle = colors.rule;
							[1150, 1260, 1370].forEach((y) => g.fillRect(90, y, SHEET.w - 180, 6));
						}}
					/>
				) : null}
				{f >= long - 40
					? Array.from({length: PAGES}, (_, i) => {
							const at = long - 16 + i * 2.6;
							const fall = tween(f, at, at + 20, 0, 1, ease.leave);
							if (f < at) return null;
							const j = (k: string): number => random(`sheet-${k}-${i}`) - 0.5;
							const top = i === PAGES - 1;
							// Two landed pages above hide this one: every sixth stays as plain paper for the ragged edge, and one block
							// stands in for the rest (45 full sheets took two seconds a frame to draw).
							const covered = i + 2 < PAGES && f > at + 2 * 2.6 + 21;
							if (covered && i % 6 !== 0) return null;
							return (
								<mesh key={`${i}-${covered}`} renderOrder={-i} position={[j('x') * 0.14 * (top ? 0 : 1), 0.02 + i * 0.022 + (1 - fall) * 5, j('z') * 0.14 * (top ? 0 : 1)]} rotation={[-Math.PI / 2 + (1 - fall) * 0.4, 0, j('r') * (top ? 0 : 0.05)]} castShadow receiveShadow={!covered}>
									<boxGeometry args={[4.7, 6.08, 0.018]} />
									{covered ? <meshLambertMaterial color={colors.paper_edge} /> : [0, 1, 2, 3, 4, 5].map((k) => (
										<meshStandardMaterial key={k} attach={`material-${k}`} color={k === 4 ? '#FFFFFF' : colors.paper_edge} map={k === 4 ? page : null} roughness={0.9} />
									))}
								</mesh>
							);
						})
					: null}
				{landed > 0 ? (
					<mesh position={[0, 0.01 + landed * 0.011, 0]} castShadow>
						<boxGeometry args={[4.68, landed * 0.022, 6.06]} />
						<meshLambertMaterial color={colors.paper_edge} />
					</mesh>
				) : null}
				{pen > 0.001 ? <Pen t={pen} /> : null}
				{keys > 0.001 ? (
					<group position={[-4.7 - (1 - keys) * 6, 0.05, 0.9]} rotation={[-Math.PI / 2, 0, 0.9 + (1 - keys) * 2]}>
						<mesh geometry={key} castShadow>
							<meshStandardMaterial color="#D6B65C" roughness={0.32} metalness={0.55} />
						</mesh>
					</group>
				) : null}
			</Desk3D> : null}
			{f < long ? <Tag x={96} y={946}>ILLUSTRATION</Tag> : null}
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 380, background: `linear-gradient(0deg, ${colors.bg} 52%, transparent)`, opacity: on(f, long)}} />
			<Label x={96} y={918} size={56} color={colors.text} weight={700} opacity={on(f, long + 40) * (1 - on(f, sum - 10))}>45 PAGES</Label>
			<Label x={96} y={838} size={36} color={colors.text} opacity={on(f, sum)}>THE BOARD&apos;S FIRST PROPOSAL</Label>
			<Label x={96} y={886} size={76} color={colors.marker} weight={700} spacing={-1} opacity={on(f, sum)}>$2,070,000 ÷ $90,000 = ?</Label>
			<Label x={1824} y={984} size={32} color={colors.sub} align="right" spacing={0} opacity={on(f, long + 40)}>Declaration, Book 3617, Page 354</Label>
		</Table>
	);
};

export const Opening: React.FC = () => (
	<>
		<Sequence durationInFrames={CUT.lots}>
			<BillShot />
		</Sequence>
		<Sequence from={CUT.lots} durationInFrames={CUT.names - CUT.lots}>
			<LotsShot />
		</Sequence>
		<Sequence from={CUT.names}>
			<DocumentShot />
		</Sequence>
	</>
);
