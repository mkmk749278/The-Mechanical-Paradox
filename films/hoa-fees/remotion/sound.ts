import type {SfxCue, SfxName} from '../../../lib/remotion/sfx';
import timing from '../vo/timing.json';
import {cues} from './cues';

// The film's effects, on the same spoken words the picture moves on (scripts/export_cues.mjs writes sound/sfx.json).
// Small and real: paper, a printer, a stamp, a pen. Nothing on every cut.

/** How the sentence opens, exactly as written, the phrase, the sound, its level, and frames before the word. */
type Line = readonly [opening: string, phrase: string, sfx: SfxName, gainDb: number, early?: number];

const LINES: readonly Line[] = [
	['Two thousand five hundred dollars a month', 'Two thousand', 'typewriter', -12],
	["It's the H.O.A. fee", "It's the", 'stamp', -10],
	['Fifty-six.', 'Fifty-six', 'counter_land', -13],
	['So we opened this one', 'So we opened', 'paper_turn', -14],
	['Seven thousand five hundred dollars, a month', 'Seven thousand', 'counter_land', -11],
	['At the meeting', 'voted for', 'relay_click', -14],
	['The total to collect', 'two million', 'typewriter', -13],
	["And each lot's share", 'ninety thousand', 'typewriter', -13],
	['So put one over the other', 'put one over', 'pen_scratch', -15],
	['Twenty-three.', 'Twenty-three', 'counter_land', -11],
	['One lot is listed', 'One lot', 'relay_click', -15],
	['Twenty-three belong', 'Twenty-three', 'relay_click', -13],
	['And fifty-six are listed', 'fifty-six', 'counter_land', -12],
	["Now here's the line", "Now here's", 'paper_turn', -14],
	['The common areas', 'The common', 'pen_scratch', -17],
	['Anything handed over', 'Anything', 'pen_scratch', -17],
	['And then, any and all', 'any and all', 'pen_scratch', -14],
	['The declarant is the developer', 'the developer', 'stamp', -12],
	["There's a second line", "There's a second", 'paper_turn', -15],
	['Spread it over all eighty', "it's about", 'typewriter', -14],
	['Spread it over twenty-three', 'Spread it', 'coin', -20],
	['Spread it over twenty-three', 'seventy-five hundred', 'counter_land', -11],
	['The board has explained', 'The board', 'paper_turn', -14],
	['The association says more than', 'more than twenty', 'pen_scratch', -17],
	['The association says none', 'none of their', 'pen_scratch', -17],
	['Then two board members', 'and a jury', 'pen_scratch', -17],
	['In that first budget', 'over half', 'counter_land', -14],
	['For the landscaping', 'For the', 'relay_click', -15],
	['Twenty percent a year', 'Twenty percent', 'stamp', -11],
	['So where did the limit go', 'where did', 'paper_tear', -18],
	["Here's how that sentence", "Here's how", 'paper_turn', -14],
	['After the declarant', 'After', 'pen_scratch', -16],
	['After.', 'After', 'stamp', -10],
	['One lot is enough', 'One lot', 'counter_land', -12],
	['Under this', 'Under this', 'paper_turn', -15],
	['So if you stay home', 'your empty chair', 'relay_click', -13],
	['Florida has it written', 'Florida', 'paper_turn', -15],
	['Here, the rules say', 'Here', 'paper_turn', -15],
	["But it doesn't have to", "But it doesn't", 'pen_scratch', -15],
	['In Arizona', 'In Arizona', 'pen_scratch', -16],
	['An actual yes', 'An actual', 'stamp', -11],
	['So before you sign', 'open your long', 'paper_turn', -13],
	['The first is declarant', 'declarant', 'relay_click', -13],
	['The second is exempt', 'exempt', 'relay_click', -13],
	['And the third is increase', 'increase', 'relay_click', -13],
	['The lawyers, the roof', 'The lawyers', 'paper_turn', -15, 4],
	['The lawyers, the roof', 'the roof', 'paper_turn', -15, 4],
	['The lawyers, the roof', 'the grass', 'paper_turn', -15, 4],
	['But look at the bottom', 'the bottom', 'pen_scratch', -15],
	['You need both', 'to make your bill', 'counter_land', -12],
	['Next time', 'a bill you get', 'typewriter', -14, 6],
	['And a charge on it', "that isn't for", 'pen_scratch', -13],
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
	{frame: cues.total + 24, sfx: 'typewriter', gainDb: -14},
	{frame: cues.total + 66, sfx: 'stamp', gainDb: -12},
];
