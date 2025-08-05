import { DatabaseClass } from '../../services/database';

export async function load() {
	const database = DatabaseClass.init();
	const res = await database.words;

	return {
		db: res?.db || {},
		topics: res?.topics || []
	};
}
