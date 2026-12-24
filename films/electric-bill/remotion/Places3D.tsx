import React from 'react';
import {RealMap} from './RealMap';

// The film's real places in 3D. Photo dates: Ashburn 10 AUG 2025, Middlesex County 9 AUG 2023, homes near Phoenix 17 SEP 2023.

export const MapAshburn: React.FC<{length?: number}> = ({length = 240}) => (
	<RealMap file="map_ash" metres={1200} length={length} place="Ashburn, Virginia" note="Data centers among other buildings, AUG 2025"
		flight={{from: [[90, 360, 560], [-70, 10, 60]], to: [[-120, 270, 430], [-130, 10, -20]]}} />
);

export const MapJersey: React.FC<{length?: number}> = ({length = 240}) => (
	<RealMap file="map_nj" metres={900} length={length} place="Middlesex County, New Jersey" note="AUG 2023"
		flight={{from: [[90, 400, 420], [80, 10, 190]], to: [[210, 340, 390], [170, 10, 190]]}} />
);

/** Photo 16 JUN 2023, heights 2020. */
export const MapBesideHomes: React.FC<{length?: number; say?: {at: number; text: string; size?: number; color?: string}}> = ({length = 270, say}) => (
	<RealMap file="map_phx" metres={900} length={length} place="A data center beside homes, Phoenix" note="JUN 2023" say={say}
		flight={{from: [[-200, 270, 400], [20, 10, 40]], to: [[-20, 220, 340], [70, 10, 0]]}} />
);

export const MapPhoenix: React.FC<{length?: number; say?: {at: number; text: string; size?: number; now?: {at: number; text: string}}}> = ({length = 240, say}) => (
	<RealMap file="map_az" metres={900} length={length} place="Homes near Phoenix, Arizona" note="SEP 2023" say={say}
		flight={{from: [[60, 330, 380], [30, 10, 90]], to: [[-90, 260, 300], [-60, 10, 20]]}} />
);
