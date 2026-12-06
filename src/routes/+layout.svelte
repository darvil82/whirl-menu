<script lang="ts">
	import '#lib/app.css';

	const { children } = $props();
</script>

<main>
	{@render children()}
</main>

<style>
	main {
		overflow: hidden;
		height: 100vh;
	}
</style>
