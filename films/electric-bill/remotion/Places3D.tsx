import React from 'react';
import {RealMap} from './RealMap';

// The film's real places in 3D. Photo dates: Ashburn 10 AUG 2025, Middlesex County 9 AUG 2023, Phoenix area 17 SEP 2023.

export const MapAshburn: React.FC<{length?: number}> = ({length = 240}) => (
	<RealMap file="map_ash" metres={1200} length={length} place="Ashburn, Virginia" note="Data centers among other buildings, AUG 2025"
		flight={{from: [[90, 360, 560], [-70, 10, 60]], to: [[-120, 270, 430], [-130, 10, -20]]}} />
);

export const MapJersey: React.FC<{length?: number}> = ({length = 240}) => (
	<RealMap file="map_nj" metres={900} length={length} place="Middlesex County, New Jersey" note="AUG 2023"
		flight={{from: [[90, 400, 420], [80, 10, 190]], to: [[210, 340, 390], [170, 10, 190]]}} />
);

/** The same data centers from the other side, lower: the demand that is already there. */
export const MapAshburnLow: React.FC<{length?: number}> = ({length = 300}) => (
	<RealMap file="map_ash" metres={1200} length={length} place="Ashburn, Virginia" note="Data centers among other buildings, AUG 2025"
		flight={{from: [[-430, 210, 330], [-60, 10, 40]], to: [[-300, 170, 390], [40, 10, 40]]}} />
);

export const MapPhoenix: React.FC<{length?: number; say?: {at: number; text: string}}> = ({length = 240, say}) => (
	<RealMap file="map_az" metres={900} length={length} place="Homes near Phoenix, Arizona" note="SEP 2023" say={say}
		flight={{from: [[60, 330, 380], [30, 10, 90]], to: [[-90, 260, 300], [-60, 10, 20]]}} />
);
