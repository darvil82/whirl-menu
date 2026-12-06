<script lang="ts">
	import { time } from '#lib/scripts/time.svelte.ts';
</script>

<span class="date"> {time.dateFormatted} </span>

<style>
	.date {
		position: absolute;
		top: 50%;
		left: 50%;
		translate: -50% calc(-50% + 50%);
		color: var(--color-dark);
		font-size: 5vh;
		font-weight: 500;
	}
</style>
