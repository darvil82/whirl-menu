<script lang="ts">
	import type { ChannelThumbnailData } from '#lib/scripts/menu/channels/runtimeChannel.ts';

	const props: ChannelThumbnailData = $props();
</script>

<div class="disc-channel">
	<div class="disc"></div>
</div>

<style>
	.disc-channel {
		position: absolute;
		inset: 0;
		background: linear-gradient(white 50%, rgb(248, 248, 248) 50%);
		display: grid;
		place-content: center;
	}

	.disc {
		position: relative;
		height: 14.5vh;
		aspect-ratio: 1;
		translate: 0 -0.4vh;
		--base: rgb(190, 190, 190);
		--shine: rgb(230, 230, 230);
		animation: disc-rotate 7s linear infinite;

		&::after {
			content: '';
			position: absolute;
			inset: 0;

			mask: radial-gradient(
				transparent 7%,
				white 7% 12%,
				transparent 12% 17%,
				white 17% 20%,
				transparent 20% 22.5%,
				white 22.5% 65%,
				transparent 65% 68%,
				white 68% 71%,
				transparent 71%
			);
			background:
				radial-gradient(transparent 67%, var(--base) 67%),
				conic-gradient(
					var(--shine),
					var(--base) 45deg 50deg,
					var(--shine) 80deg,
					var(--base) 100deg,
					var(--shine) 130deg,
					var(--shine) 170deg,
					var(--base) 170deg,
					var(--shine) 190deg,
					var(--shine) 210deg,
					var(--base) 240deg 270deg,
					var(--shine) 270deg 290deg,
					var(--base) 310deg,
					var(--shine) 360deg
				);
			filter: blur(6px);
		}

		&::before {
			position: absolute;
			top: 105%;
			inset-inline: 0;
			content: '';
			height: inherit;
			background: var(--shine);
			border: 0.3vh solid var(--base);
			border-radius: 50%;
			opacity: 0.25;
		}
	}

	@keyframes disc-rotate {
		0% {
			transform: rotateY(0deg);
			filter: brightness(1);
		}
		12.5% {
			transform: rotateY(90deg);
			filter: brightness(0.85);
		}
		15% {
			filter: brightness(1.12);
		}
		30% {
			transform: rotateY(0deg);
			filter: brightness(1);
		}
	}
</style>
