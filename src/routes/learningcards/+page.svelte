<script lang="ts">
	import type { GameState } from '../../types/state';
	import { getRandomRecord } from '../../utils/random';

	export let data;

	let { db, topics } = data;
	let isFlipped = false;
	let chosenTopic = topics[0];
	let meaning = '';
	let chosenW = '';
	let state: GameState = 'select';

	const handleClick = () => {
		isFlipped = !isFlipped;
	};

	let start = () => {
		const { randomRecord, means } = getRandomRecord(db[chosenTopic]);
		meaning = means;
		chosenW = randomRecord;
		state = 'playing';
	};
	let restart = () => {
		state = 'select';
	};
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
		<section class="content">
			<section><p id="word">{chosenTopic}</p></section>
			<!-- svelte-ignore a11y-click-events-have-key-events -->
			<div
				class="flip-box"
				role="button"
				tabindex="0"
				aria-roledescription="Show answer"
				on:click={handleClick}
			>
				<div class="flip-box-inner" class:flip-it={isFlipped}>
					<div class="flip-box-front">
						{chosenW}
					</div>
					<div class="flip-box-back">
						{meaning}
					</div>
				</div>
			</div>
			<div class="btn-wrap">
				<button on:click={start} class="chose">Másik szó</button>
				<button on:click={restart} class="chose">Új témakör</button>
			</div>
		</section>
	{/if}
</main>
