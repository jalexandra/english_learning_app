<script lang="ts">
	import type { GameState } from '../../types/state';
	import { getRandomRecord } from '../../utils/random';

	export let data;
	let { db, topics } = data;

	let chosenTopic = topics[0];
	let fault = 0;
	let maxFault = 10;
	let inp = '';
	let state: GameState = 'select';
	let meaning = '';
	let used: string[] = [];
	let chosenW = '';

	$: hints = fault > 7 ? db[chosenTopic][chosenW] : fault > 4 ? [db[chosenTopic][chosenW][0]] : [];
	$: renderedWord = chosenW
		.split('')
		.reduce(
			(acc, char) =>
				(acc +=
					char === ' '
						? ' ␣ '
						: used.includes(char) || ['-', '!', '?'].includes(char)
							? char
							: '_ '),
			''
		);

	let onKeyUp = () => {
		const key = inp;
		inp = '';
		if (!isLetter(key) || isUsed(key, used)) {
			return;
		}
		used = [...used, key];
		console.log('used', isValid(key, chosenW));
		if (isValid(key, chosenW)) {
			if (hasWon()) {
				state = 'won';
			}
			return;
		}
		fault++;
		if (isDead(fault, maxFault)) {
			state = 'lost';
		}
	};

	function start() {
		used = [];
		fault = 0;
		const { randomRecord, means } = getRandomRecord(db[chosenTopic]);
		meaning = means;
		chosenW = randomRecord;
		state = 'playing';
	}

	function restart() {
		state = 'select';
	}

	function isUsed(c: string, used: string[]) {
		c = c.toLowerCase();
		return used.includes(c);
	}

	function isLetter(c: string) {
		return c.length === 1 && c.match(/[a-zöüóőúűáéí]/i);
	}

	function isValid(c: string, chosenW: string) {
		return chosenW.split('').includes(c);
	}

	function isDead(fault: number, maxFault: number) {
		return fault >= maxFault;
	}

	function hasWon() {
		return chosenW.split('').every((c) => ['-', '!', '?', ' '].includes(c) || used.includes(c));
	}
</script>

<main>
	{#if state === 'select'}
		<section>
			<h1>Válassz témakört!</h1>
			<div class="selection">
				<select bind:value={chosenTopic}>
					{#each topics as topic}
						<option value={topic}>{topic}</option>
					{/each}
				</select>
				<button on:click={start}>Mehet</button>
			</div>
		</section>
	{:else if state === 'playing'}
		<div class="row">
			<div class="col">
				<section><p id="word">{chosenTopic}</p></section>
				<section><img src="/src/lib/images/{fault}.png" alt="" id="img" /></section>
			</div>
			<section class="col">
				<div class="word-container">
					<p id="word">{renderedWord}</p>
				</div>
				<ul class="hints" id="hints">
					{#each hints as hint}
						<p>{hint}</p>
					{/each}
				</ul>
				<div class="chars">
					<p>Felhasznált betűk:</p>
					<p id="chars">{used}</p>
				</div>
				<div class="input">
					<input bind:value={inp} type="text" id="input" on:input={() => onKeyUp()} />
				</div>
				<div>
					<p>Hibák száma: {fault}/{maxFault}</p>
				</div>
			</section>
		</div>
	{:else if state === 'won'}
		<div class="result">
			<p id="stat">Nyertél</p>
			<p>{chosenW} = {meaning}</p>
			<button on:click={restart}>Újra</button>
		</div>
	{:else}
		<div class="result">
			<p id="stat">Veszítettél</p>
			<p>{chosenW} = {meaning}</p>
			<button on:click={restart}>Újra</button>
		</div>
	{/if}
</main>
