import type { DB } from '../types/database';

export function getRandomInt(min: number, max: number) {
	min = Math.ceil(min);
	max = Math.floor(max);
	return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function getRandomRecord(db: DB[string]) {
	const keys = Object.keys(db || {});
	const rndKey = keys[getRandomInt(0, keys.length - 1)];
	const means = db[rndKey][1];
	return { randomRecord: rndKey, means };
}
