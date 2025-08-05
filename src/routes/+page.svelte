<script>
	import { base } from '$app/paths';
</script>

<svelte:head>
	<title>Home</title>
	<meta name="description" content="Svelte demo app" />
</svelte:head>

<section>
	<h1>Válassz játékot!</h1>
</section>
<section class="games">
	<div class="card">
		<a href="{base}/learningcards"><h1>Tanuló kártya</h1></a>
	</div>

	<div class="card">
		<a href="{base}/hangman"><h1>Akasztófa</h1></a>
	</div>
</section>

<style>
	section.games {
		padding-top: 5%;
		display: flex;
		flex-direction: row;
		justify-content: space-around;
		flex-wrap: wrap;
		gap: 24px;
	}

	div.card {
		width: 20rem;
		height: 20rem;
		background-color: #43d911;
		border-radius: 30px;
	}
</style>
