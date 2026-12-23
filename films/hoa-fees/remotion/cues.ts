import timing from '../vo/timing.json';
import {makeCues, type Timing} from '../../../lib/remotion/timing';

// Every scene cues to spoken words through this one file: the measured times of the recorded voice (scripts/vo_timing.py).
export const cues = makeCues(timing as unknown as Timing);
