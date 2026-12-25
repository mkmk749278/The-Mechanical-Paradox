import {SHORT_FORECAST_FRAMES, SHORT_STATION_FRAMES, ShortForecast, ShortStation} from '../films/electric-bill/remotion/Shorts';
import React from 'react';
import {Composition, Folder, Still} from 'remotion';
import {video} from '../lib/remotion/brand';
import {loadBrandFonts} from '../lib/remotion/fonts';
import {ChannelSting, OUTRO_FRAMES, STING_FRAMES} from './channel/ChannelSting';
import {EngineCheck} from './dev/EngineCheck';
import {EXEMPT_FRAMES, ExemptPage} from '../films/hoa-fees/remotion/ExemptPage';
import {Opening, OPENING_FRAMES} from '../films/hoa-fees/remotion/Opening';
import {PLACE_FRAMES, PlaceIntro} from '../films/hoa-fees/remotion/PlaceIntro';
import {Split, SPLIT_FRAMES} from '../films/hoa-fees/remotion/Split';
import {FEE_SUM_FRAMES, FeeSum} from '../films/hoa-fees/remotion/FeeSum';
import {Limit, LIMIT_FRAMES} from '../films/hoa-fees/remotion/Limit';
import {SECOND_LINE_FRAMES, SecondLine} from '../films/hoa-fees/remotion/SecondLine';
import {Film, FILM_FRAMES} from '../films/hoa-fees/remotion/Film';
import {Closing, CLOSING_FRAMES} from '../films/hoa-fees/remotion/Closing';
import {States, STATES_FRAMES} from '../films/hoa-fees/remotion/States';
import {SHORT_CHAIR_FRAMES, SHORT_SPLIT_FRAMES, ShortChair, ShortSplit} from '../films/hoa-fees/remotion/Shorts';
import {WHY_BIG_FRAMES, WhyBig} from '../films/hoa-fees/remotion/WhyBig';
import {LOT_COUNT_FRAMES, LotCount} from '../films/hoa-fees/remotion/LotCount';
import {Film as BillFilm, FILM_FRAMES as BILL_FRAMES, SCENES as BILL_SCENES} from '../films/electric-bill/remotion/Film';
import {MapAshburn, MapJersey} from '../films/electric-bill/remotion/Places3D';
import {ThumbBills, ThumbPylons, ThumbTown} from '../films/electric-bill/remotion/Thumbs';
import {ThumbCap, ThumbHouse, ThumbJump} from '../films/hoa-fees/remotion/Thumbs';


loadBrandFonts();

const size = {fps: video.fps, width: video.width, height: video.height};

// Every film registers its compositions here, inside its own <Folder> (PLAYBOOK §10.1).
export const Root: React.FC = () => (
	<>
		<Folder name="Channel">
			<Composition id="ChannelSting" component={ChannelSting} durationInFrames={STING_FRAMES} defaultProps={{endScreen: false}} {...size} />
			<Composition id="ChannelOutro" component={ChannelSting} durationInFrames={OUTRO_FRAMES} defaultProps={{endScreen: true}} {...size} />
		</Folder>
		<Folder name="HoaFees">
			<Composition id="HoaOpening" component={Opening} durationInFrames={OPENING_FRAMES} {...size} />
			<Composition id="HoaPlace" component={PlaceIntro} durationInFrames={PLACE_FRAMES} {...size} />
			<Composition id="HoaFeeSum" component={FeeSum} durationInFrames={FEE_SUM_FRAMES} {...size} />
			<Composition id="HoaLotCount" component={LotCount} durationInFrames={LOT_COUNT_FRAMES} {...size} />
			<Composition id="HoaExempt" component={ExemptPage} durationInFrames={EXEMPT_FRAMES} {...size} />
			<Composition id="HoaSecondLine" component={SecondLine} durationInFrames={SECOND_LINE_FRAMES} {...size} />
			<Composition id="HoaSplit" component={Split} durationInFrames={SPLIT_FRAMES} {...size} />
			<Composition id="HoaWhyBig" component={WhyBig} durationInFrames={WHY_BIG_FRAMES} {...size} />
			<Composition id="HoaLimit" component={Limit} durationInFrames={LIMIT_FRAMES} {...size} />
			<Composition id="HoaStates" component={States} durationInFrames={STATES_FRAMES} {...size} />
			<Composition id="HoaFilm" component={Film} durationInFrames={FILM_FRAMES} {...size} />
			<Composition id="HoaClosing" component={Closing} durationInFrames={CLOSING_FRAMES} {...size} />
			<Composition id="HoaShortSplit" component={ShortSplit} durationInFrames={SHORT_SPLIT_FRAMES} fps={video.fps} width={1080} height={1920} />
			<Composition id="HoaShortChair" component={ShortChair} durationInFrames={SHORT_CHAIR_FRAMES} fps={video.fps} width={1080} height={1920} />
			<Still id="HoaThumbHouse" component={ThumbHouse} width={1920} height={1080} />
			<Still id="HoaThumbCap" component={ThumbCap} width={1920} height={1080} />
			<Still id="HoaThumbJump" component={ThumbJump} width={1920} height={1080} />
		</Folder>
		<Folder name="ElectricBill">
			<Still id="BillThumbBills" component={ThumbBills} width={1920} height={1080} />
			<Still id="BillThumbTown" component={ThumbTown} width={1920} height={1080} />
			<Still id="BillThumbPylons" component={ThumbPylons} width={1920} height={1080} />
			<Composition id="BillMapAshburn" component={MapAshburn} durationInFrames={240} fps={60} width={1920} height={1080} />
			<Composition id="BillMapJersey" component={MapJersey} durationInFrames={240} fps={60} width={1920} height={1080} />
			<Composition id="BillShortStation" component={ShortStation} durationInFrames={SHORT_STATION_FRAMES} fps={60} width={1080} height={1920} />
			<Composition id="BillShortForecast" component={ShortForecast} durationInFrames={SHORT_FORECAST_FRAMES} fps={60} width={1080} height={1920} />
			<Composition id="BillFilm" component={BillFilm} durationInFrames={BILL_FRAMES} {...size} />
			{BILL_SCENES.map(({name, frames, Scene}) => (
				<Composition key={name} id={`Bill${name}`} component={Scene} durationInFrames={frames} {...size} />
			))}
		</Folder>
		<Folder name="Dev">
			<Composition id="EngineCheck" component={EngineCheck} durationInFrames={240} {...size} />
		</Folder>
	</>
);
