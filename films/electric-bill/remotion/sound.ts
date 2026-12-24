import type {SfxCue, SfxName} from '../../../lib/remotion/sfx';
import timing from '../vo/timing.json';
import {cues} from './cues';

// The film's effects, on the same spoken words the picture moves on (scripts/export_cues.mjs writes sound/sfx.json).
// Small and real: paper, a printer, a stamp, a pen, a switch. Nothing on every cut.

/** How the sentence opens, exactly as written, the phrase, the sound, its level, and frames before the word. */
type Line = readonly [opening: string, phrase: string, sfx: SfxName, gainDb: number, early?: number];

const LINES: readonly Line[] = [
	['Two electric bills', 'Two electric', 'paper_turn', -14],
	['A hundred and fifty-six dollars', 'A hundred', 'typewriter', -14],
	['And a hundred and eighty-three', 'a hundred', 'typewriter', -12],
	['Twenty-seven dollars more', 'Twenty-seven', 'counter_land', -11],
	["And the main reason isn't", "isn't on", 'paper_tear', -14],
	["It's called capacity", 'capacity', 'stamp', -10],
	["So where is it on your bill", 'where is it', 'paper_turn', -14],
	['Look for a line', 'supply', 'pen_scratch', -15],
	["The utility's own guide", "The utility's own", 'paper_turn', -14],
	['And the utility makes no profit', 'no profit', 'pen_scratch', -16],
	['Then you may be somewhere', 'Georgia', 'relay_click', -15],
	['And in Great Britain', 'Great Britain', 'relay_click', -15],
	['In that part of New Jersey', 'fifty-four dollars', 'relay_click', -13],
	['A year later, two hundred', 'two hundred', 'counter_land', -10],
	['Five times as much', 'Five times', 'stamp', -12],
	['Data centers.', 'Data centers', 'relay_click', -12],
	['The difference, over four', 'twenty-nine billion', 'counter_land', -10],
	['The newest price came out', 'December', 'counter_land', -13],
	["It's as high as the rules", 'as high', 'relay_click', -14],
	['About four parts in ten', 'four parts', 'counter_land', -11],
	["By the watchdog's count", 'the other six', 'relay_click', -14],
	['As we finished this', 'no ruling', 'stamp', -14],
	['A big new customer', 'smaller', 'pen_scratch', -16],
	['But on that first big jump', 'about half', 'counter_land', -13],
	['So where does the money go', 'where does', 'coin', -20],
	['But in that newest auction', 'less than one percent', 'relay_click', -13],
	['In December, the state voted', 'three to two', 'stamp', -13],
	['When a new data center connects', "can't be passed", 'paper_turn', -14],
	["But it's only for new ones", 'only for new', 'pen_scratch', -16],
	["So here's what to do", "here's what", 'paper_turn', -13],
	["If you're in the U.S.", 'the price per', 'pen_scratch', -14],
	['Then find the same month', 'the same month', 'paper_turn', -15],
	['If you used the same', 'that number went up', 'relay_click', -14],
	['A year later, the state expected', 'three dollars', 'typewriter', -15],
	["But that's still about", 'twenty-four dollars', 'counter_land', -13],
	['Next time', 'your home insurance', 'typewriter', -14, 6],
	['And a photo of your roof', 'a photo', 'relay_click', -13],
];

const sentence = (opening: string): {startFrame: number; endFrame: number} => {
	const [hit, other] = timing.sentences.filter((s) => s.text.startsWith(opening));
	if (!hit || other) throw new Error(`"${opening}" opens ${hit ? 'more than one sentence' : 'no sentence'}`);
	return hit;
};

export const filmCues = (): SfxCue[] => [
	...LINES.map(([opening, phrase, sfx, gainDb, early = 0]) => {
		const s = sentence(opening);
		return {frame: Math.max(0, cues.within(phrase, s.startFrame, s.endFrame).start - early), sfx, gainDb};
	}),
	// the mark at the end: the bill prints, then its line is drawn out
	{frame: cues.total + 64, sfx: 'typewriter', gainDb: -14},
	{frame: cues.total + 106, sfx: 'stamp', gainDb: -12},
];
