// Pages shown in the film: cropped captures (23 DEC 2026), otherwise unaltered. Boxes are the measured rectangles of the quoted
// words in the image's own pixels: x, y, width, height, one per printed line. Rebuild both together, never one alone.
export type Box = readonly [number, number, number, number];
export const PAGES = {
	statement: {file: 'page_statement.jpg', w: 1824, h: 2225, box: {
		sued: [[58, 524, 572, 48]],
		notStart: [[1655, 524, 72, 48], [58, 582, 744, 48]],
		noJury: [[1650, 582, 93, 48], [58, 640, 448, 48]],
		dropped: [[844, 640, 823, 48], [58, 697, 422, 48]],
		claims: [[732, 697, 807, 48]],
		verdict: [[918, 755, 797, 48], [58, 812, 717, 48]],
		trial: [[980, 870, 732, 48], [58, 928, 1047, 48]],
		bills: [[1509, 1043, 211, 48], [58, 1100, 651, 48]],
		behind: [[1305, 1273, 287, 48], [58, 1331, 819, 48]],
		carried: [[1548, 1331, 185, 48], [58, 1388, 615, 48]],
		down: [[1032, 2022, 696, 48], [58, 2080, 1332, 48]],
		head: [[58, 92, 1311, 58]],
	}},
	nc: {file: 'page_nc.jpg', w: 1680, h: 1660, box: {
		ratified: [[1086, 883, 575, 41], [19, 926, 913, 41]],
		rejects: [[19, 970, 274, 41]],
		number: [[48, 19, 164, 41]],
	}},
	az: {file: 'page_az.jpg', w: 1680, h: 2440, box: {
		twenty: [[888, 144, 508, 41]],
		approval: [[752, 187, 902, 41], [19, 230, 171, 41]],
		number: [[19, 19, 128, 41]],
	}},
	ca: {file: 'page_ca.jpg', w: 1824, h: 2190, box: {
		owner: [[1141, 1163, 461, 53], [153, 1220, 1584, 53]],
		except: [[1441, 1335, 131, 53], [153, 1393, 718, 53]],
	}},
	fl: {file: 'page_fl.jpg', w: 1824, h: 860, box: {
		obligated: [[305, 444, 839, 41]],
		excused: [[1120, 357, 680, 41]],
	}},
} as const satisfies Record<string, {file: string; w: number; h: number; box: Record<string, readonly Box[]>}>;
