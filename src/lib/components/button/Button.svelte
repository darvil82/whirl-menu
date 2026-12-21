<script lang="ts">
	import './base.css';
	import { onMount } from 'svelte';
	import { ButtonBehavior, type ButtonProps } from './base.svelte';

	const props: ButtonProps = $props();
	const behavior = new ButtonBehavior(() => props);

	onMount(() => behavior.detach);
</script>

<button
	class="styled-button"
	bind:this={behavior.element}
	class:clicked={behavior.isClicked}
	class:no-border={behavior.props.noBorder}
	class:disabled={behavior.props.disabled}
>
	{@render behavior.props.children()}
	<div class="button-effect"></div>
</button>

<style>
	button {
		--effects-top: 0.3em;

		font-size: 5.5vh;
		height: 15vh;
		padding-inline: 10vh;
		border-radius: 50em;
		color: #464646;
		background: #e3e8ef;
		box-shadow: inset 0 0 0.25em 0.2em #bcc8d8;
		position: relative;
		isolation: isolate;

		&::before {
			content: '';
			position: absolute;
			top: var(--effects-top);
			inset-inline: 1.25em;
			height: 0.82em;
			background: #fff;
			border-top-right-radius: 50rem;
			border-bottom-right-radius: 50rem;
			z-index: -1;
		}

		&::after {
			--circle-size: 45%;
			content: '';
			position: absolute;
			top: var(--effects-top);
			left: 0.3em;
			height: 2em;
			aspect-ratio: 1;
			background: radial-gradient(
				circle at 1.1em 1.75em,
				transparent,
				transparent var(--circle-size),
				#fff var(--circle-size)
			);
			clip-path: polygon(0 0, 50% 0, 50% 100%, 0 100%);
			border-radius: 50rem;
			z-index: -1;
		}

		.button-effect {
			border-radius: inherit;
			position: absolute;
			inset: 0;
			background: white;
			opacity: var(--button-effect-opacity);
			pointer-events: none;
		}
	}
</style>
