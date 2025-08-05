import { createClient } from '@supabase/supabase-js';
import type { Database } from '../types/supabase';
import type { DB } from '../types/database';

export class DatabaseClass {
	readonly #supabaseUrl = 'https://fqkcbrjlbegfpkvgecey.supabase.co';
	readonly #supabaseAnonKey =
		'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZxa2NicmpsYmVnZnBrdmdlY2V5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3MDIzODM2NTEsImV4cCI6MjAxNzk1OTY1MX0.x8yAC75dSNINrPwUGDGPWxK4aGruTHEnRt7VMY9QgFU';
	readonly #supabase?: ReturnType<typeof createClient<Database>>;

	static #instance?: DatabaseClass;

	#isLoading = false;

	protected constructor() {
		this.#supabase = createClient<Database>(this.#supabaseUrl, this.#supabaseAnonKey);
	}

	static init() {
		if (!DatabaseClass.#instance) {
			DatabaseClass.#instance = new this();
		}

		return DatabaseClass.#instance;
	}

	get isLoading() {
		return this.#isLoading;
	}

	get words() {
		if (!this.#supabase) {
			throw new Error('[Database::getWords] Database is not initialized. Call Database.init first');
		}

		this.#isLoading = true;

		return this.#supabase
			.from('words')
			.select(`word, level, meaning, category (name), topics (name)`)
			.then(({ data }) => {
				const db = {} as DB;
				for (const row of data ?? []) {
					if (!row.topics || !row.category) return;

					if (!db[row.topics.name]) {
						db[row.topics.name] = {};
					}

					db[row.topics.name][row.word] = [row.category.name, row.meaning];
				}
				const topics = Object.keys(db);
				this.#isLoading = false;

				return { topics, db };
			});
	}
}
