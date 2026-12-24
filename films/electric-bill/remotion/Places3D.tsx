import React from 'react';
import {RealMap} from './RealMap';

// The film's two real places in 3D. Photo dates: Ashburn 10 AUG 2025, Middlesex County 9 AUG 2023.

export const MapAshburn: React.FC<{length?: number}> = ({length = 240}) => (
	<RealMap file="map_ash" metres={1200} length={length} place="Ashburn, Virginia" note="Data centers among other buildings, AUG 2025"
		flight={{from: [[90, 360, 560], [-70, 10, 60]], to: [[-120, 270, 430], [-130, 10, -20]]}} />
);

export const MapJersey: React.FC<{length?: number}> = ({length = 240}) => (
	<RealMap file="map_nj" metres={900} length={length} place="Middlesex County, New Jersey" note="AUG 2023"
		flight={{from: [[90, 400, 420], [80, 10, 190]], to: [[210, 340, 390], [170, 10, 190]]}} />
);
