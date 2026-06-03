<script lang="ts">
	import { MediaQuery } from 'svelte/reactivity';
	import * as HoverCard from '$lib/components/ui/hover-card';
	import * as Popover from '$lib/components/ui/popover';
	import * as Avatar from '$lib/components/ui/avatar';
	import Button from '$lib/components/ui/button/button.svelte';
	import Separator from '$lib/components/ui/separator/separator.svelte';

	let {
		media_name,
		media_url,
		media_desc,
		media_logo,
		extra = '',
		category,
		popoverOnly = false,
		useExtra = false,
		darkInvert = false,
		lightInvert = false
	} = $props();
	let hasMouse = new MediaQuery('(hover: hover) and (pointer: fine)');
	let mediaInitials = $derived(
		media_name
			.split('')
			.map((word: string) => word.charAt(0))
			.join('')
			.toUpperCase()
	);
</script>

{#if hasMouse.current === true && popoverOnly === false}
	<HoverCard.Root openDelay={150} closeDelay={300}>
		<HoverCard.Trigger target="_blank" class="w-1/3">
			<img
				src={useExtra ? extra : media_logo}
				alt=""
				srcset=""
				class="m-auto h-16 {darkInvert ? 'dark:invert' : ''} {lightInvert ? 'invert' : ''}"
			/>
		</HoverCard.Trigger>
		<HoverCard.Content>
			<div class="flex justify-between space-x-4">
				<Avatar.Root>
					<Avatar.Image src={media_logo} />
					<Avatar.Fallback>{mediaInitials}</Avatar.Fallback>
				</Avatar.Root>
				<div class="flex flex-col space-y-1">
					<h4 class="text-sm font-semibold">{media_name}</h4>
					<p class="text-sm">{media_desc}</p>
					<a href={media_url} class="self-end underline">
						<Button class="rounded-2xl border p-2">Visit site &rarr;</Button>
					</a>
				</div>
			</div>
		</HoverCard.Content>
	</HoverCard.Root>
{:else}
	<Popover.Root>
		<Popover.Trigger class="">
			<img
				src={useExtra ? extra : media_logo}
				alt=""
				srcset=""
				class="m-auto h-16 {darkInvert ? 'dark:invert' : ''} {lightInvert ? 'invert' : ''}"
			/>
		</Popover.Trigger>
		<Popover.Content>
			<div class="flex flex-col justify-between space-x-4">
				<Avatar.Root>
					<Avatar.Image src={media_logo} />
					<Avatar.Fallback>{mediaInitials}</Avatar.Fallback>
				</Avatar.Root>
				<Separator class="my-2"></Separator>
				<div class="flex flex-col space-y-1">
					<h4 class="text-md font-semibold">{media_name}</h4>
					<p class="text-sm">{media_desc}</p>
					<Separator class="my-2"></Separator>
					<a href={media_url} class="self-end underline">
						<Button class="rounded-2xl border p-2">Visit site &rarr;</Button>
					</a>
				</div>
			</div>
		</Popover.Content>
	</Popover.Root>
{/if}
