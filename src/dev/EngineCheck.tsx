import React from 'react';
import {Bill} from '../../lib/remotion/Bill';
import {Tag} from '../../lib/remotion/kit';
import {Table} from '../../lib/remotion/Table';

// Internal check of the toolkit (never shown to the owner): the table, the bill printing, two lines pulled, the total.
export const EngineCheck: React.FC = () => (
	<Table light={{x: 0.44, y: 0.45}}>
		<div style={{position: 'absolute', left: 420, top: 130}}>
			<Bill
				title="MONTHLY STATEMENT"
				lines={[
					{item: 'LINE ONE', amount: '$10.00', source: 'EXAMPLE', at: 10},
					{item: 'LINE TWO', amount: '$20.00', source: 'EXAMPLE', at: 24, pull: 110},
					{item: 'LINE THREE', amount: '$30.00', source: 'EXAMPLE', at: 38, pull: 90, back: 150},
					{item: 'LINE FOUR', amount: '$40.00', source: 'EXAMPLE', at: 52},
				]}
				total={{item: 'TOTAL', amount: '$100.00', source: 'EXAMPLE', at: 70}}
			/>
		</div>
		<Tag x={96} y={960}>ILLUSTRATION</Tag>
	</Table>
);
