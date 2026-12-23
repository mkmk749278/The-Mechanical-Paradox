import timing from '../vo/timing.provisional.json';
import {makeCues, type Timing} from '../../../lib/remotion/timing';

// Every scene cues to spoken words through this one file. When the voice is in, swap the import for ../vo/timing.json.
export const cues = makeCues(timing as unknown as Timing);
