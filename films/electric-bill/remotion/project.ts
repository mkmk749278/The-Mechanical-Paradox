import * as THREE from 'three';
import type {V3} from './Set3D';

export type Cam = {from: V3; to: V3; fov: number};

/** Where a point of the set lands on the 1920 x 1080 frame, so a label stays on its object while the camera moves. */
export const project = (cam: Cam, p: V3): {x: number; y: number} => {
	const c = new THREE.PerspectiveCamera(cam.fov, 1920 / 1080, 0.1, 200);
	c.position.set(...cam.from);
	c.lookAt(...cam.to);
	c.updateMatrixWorld();
	const v = new THREE.Vector3(...p).project(c);
	return {x: 960 + v.x * 960, y: 540 - v.y * 540};
};
