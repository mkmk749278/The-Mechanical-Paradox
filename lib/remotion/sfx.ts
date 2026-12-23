// Every visual event exposes a sound cue (PLAYBOOK §10.2, §12). Systems return cues in their own local frames;
// a film shifts them into its cues.ts, and the mix reads the same list, so picture and sound never drift.

export type SfxName =
	| 'relay_click' // a stamp, a switch, a part landing
	| 'pen_scratch' // a marker drawn across a line
	| 'quartz_tick' // counters ticking
	| 'typewriter' // a bill printing, a total landing
	| 'glass_tone' // a force vector appearing (2.4 kHz resonant tone, panned with the arrow)
	| 'metal_snap_sub' // fracture: dry snap, shear shriek, 45 Hz boom
	| 'metal_jam_sub' // a mechanism locking solid
	| 'torque_whine' // load rising in a drive
	| 'transformer_rise' // heat building (50 → 120 Hz buzz)
	| 'flow_sweep' // filtered pink noise as a boundary layer clings or lets go
	| 'whoosh'
	| 'stamp' // a rubber stamp on paper
	| 'coin' // a coin set down on the counter
	| 'counter_land' // a big number landing
	| 'paper_tear'
	| 'paper_turn'; // a page turned or slid onto the table

export type SfxCue = {frame: number; sfx: SfxName; gainDb: number; pan?: number};

export const shiftCues = (cues: SfxCue[], offset: number): SfxCue[] => cues.map((c) => ({...c, frame: c.frame + offset}));
