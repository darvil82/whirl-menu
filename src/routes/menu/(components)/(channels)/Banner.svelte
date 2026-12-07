<script lang="ts">
	import SOUNDS from '#lib/assets/sounds/soundsDefinition.ts';
	import Button from '#lib/components/button/Button.svelte';
	import ScrollArrow from '#lib/components/scrollArrows/ScrollArrow.svelte';
	import { PAGE_SCROLL_DELAY } from '#lib/scripts/menu/channels/runtimeChannel.ts';
	import { Menu } from '#lib/scripts/menu/menu.ts';
	import { SimpleSound } from '#lib/scripts/sound.ts';
	import { throttle } from '#lib/scripts/utils.svelte.ts';

	let zoom = $state(false);
	let zoomedChannel = $derived(Menu.instance().channels.zoomed.channel);

	function zoomIn() {
		if (Menu.instance().channels.zoomed.bannerShown) return;
		Menu.instance().channels.zoomed._isBannerShown = true;
		Menu.instance().channels.storage.updateOrdered();
		Menu.instance().music.fadeOut();

		setTimeout(() => {
			zoom = true;
			SimpleSound.play(SOUNDS.CHANNEL.zoomIn);
		}, 100);

		setTimeout(() => {
			Menu.instance().channels.zoomed._isFullyFocused = true;
		}, 750);
	}

	function zoomOut() {
		if (!Menu.instance().channels.zoomed.bannerShown) return;
		zoom = false;
		Menu.instance().channels.zoomed._isFullyFocused = false;
		SimpleSound.play(SOUNDS.CHANNEL.zoomOut);
		Menu.instance().music.fadeIn(3);

		setTimeout(() => {
			Menu.instance().channels.zoomed._isBannerShown = false;
		}, 500);
	}

	const changeChannel = throttle((direction: 'left' | 'right') => {
		Menu.instance().channels.zoomed.set(
			Menu.instance().channels.storage.getNext(Menu.instance().channels.zoomed.channel!, direction)
		);
		SimpleSound.play(SOUNDS.CHANNEL.scroll_page);
	}, PAGE_SCROLL_DELAY);

	$effect(() => {
		(Menu.instance().channels.zoomed.isSelected ? zoomIn : zoomOut)();
	});
</script>

{#if Menu.instance().channels.zoomed.bannerShown}
	<ScrollArrow
		position={'left'}
		show={Menu.instance().channels.zoomed.fullyFocused}
		onclick={() => changeChannel('left')}
	/>
	<ScrollArrow
		position={'right'}
		show={Menu.instance().channels.zoomed.fullyFocused}
		onclick={() => changeChannel('right')}
	/>
	<div class="banner-wrapper" class:zoom>
		<div
			class="content"
			style:transform-origin={Menu.instance().channels.zoomed.transformOrigin()}
			class:interactable={Menu.instance().channels.zoomed.fullyFocused}
		>
			<div class="banner">
				<div class="sandbox">
					{#if zoomedChannel?.banner}
						<zoomedChannel.banner></zoomedChannel.banner>
					{/if}
				</div>
			</div>
			<div class="options">
				<Button
					clickSound={SOUNDS.BUTTON.click2}
					onclick={Menu.instance().channels.zoomed.unset}
					delayedClick={false}
				>
					Wii Menu
				</Button>
				<Button>Start</Button>
			</div>
		</div>
	</div>
{/if}

<style>
	.banner-wrapper {
		position: fixed;
		display: grid;
		inset: 0;
		scale: 1.19;
		padding: 0em;
		height: 100vh;

		--duration-in: 0.4s;
		--duration-out: 0.6s;
		--tfunction-in: cubic-bezier(0.55, 0.055, 0.675, 0.19);
		--tfunction-out: cubic-bezier(0.215, 0.61, 0.355, 1);

		&,
		.content {
			transition:
				scale var(--duration-out) var(--tfunction-out),
				translate var(--duration-out) var(--tfunction-out),
				padding var(--duration-out) var(--tfunction-out),
				opacity var(--duration-out),
				background var(--duration-out);
		}

		.content {
			position: relative;
			display: flex;
			flex-direction: column;
			margin: 0em;
			mask: url('../../../../lib/assets/images/channels/channel_mask_hr.png');
			mask-size: 100% 100%;
			scale: 0.16;
			translate: 0.6em -0.6em;
			will-change: contents;
			opacity: 0;

			&:not(.interactable) {
				mask: url('../../../../lib/assets/images/channels/channel_mask_lr.png'); /* switch to high res mask when finally zommed in */
				mask-size: 100% 100%;
				pointer-events: none;
			}

			.banner {
				place-content: center;
				position: relative;
				flex-grow: 1;

				.sandbox {
					position: absolute;
					inset: 0;
				}
			}

			.options {
				--gradient: radial-gradient(40vw at 50% -75%, rgba(255, 255, 255, 1), transparent);
				position: relative;
				display: grid;
				grid-template-columns: 0.5fr 1fr 1fr 0.5fr;
				gap: 3em;
				padding: 2.5em;
				padding-top: 0.75em;
				background:
					var(--gradient),
					repeating-linear-gradient(to bottom, #e4e4e1, #e4e4e1 0.2vh, #cecec4 0.2vh, #cecec4 0.8vh);

				&::before {
					--curvature: 0.32em;
					--border: 0.1em;
					position: absolute;
					content: '';
					inset-inline: -2%;
					top: calc(var(--curvature) * -1);
					height: calc(var(--curvature) * 2);
					clip-path: polygon(
						0 -100%,
						100% -100%,
						100% 52%,
						0 52%
					); /* 52 seems to work fine at the edge of the bottom */
					background: var(--gradient), #cecec4;
					border-top-left-radius: 50%;
					border-top-right-radius: 50%;
					box-shadow: 0 calc(var(--border) * -1) 0 0 black;
				}

				:global(button) {
					&:first-of-type {
						grid-column: 2;
					}

					&:last-of-type {
						grid-column: 3;
					}
				}
			}
		}

		&.zoom {
			scale: 1;
			background: black;
			padding: 1em;

			.content {
				scale: 1;
				opacity: 1;
				translate: 0 0;
			}

			&,
			.content {
				transition:
					scale var(--duration-in) var(--tfunction-in),
					translate var(--duration-in) var(--tfunction-in),
					padding var(--duration-in) var(--tfunction-in),
					opacity var(--duration-in),
					background var(--duration-in);
			}
		}
	}
</style>
