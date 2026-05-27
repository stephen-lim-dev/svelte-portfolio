<script lang="ts">
	import * as Avatar from '$lib/components/ui/avatar';
	import Section from '../section/section.svelte';
	import { onMount } from 'svelte';
	import * as Accordion from '$lib/components/ui/accordion';

	type orientation = 'l' | 'r' | 't' | 'b';

	let {
		children = undefined,
		title = undefined,
		subText = undefined,
		description = undefined,
		backgroundImage = undefined,
		avatarImage = undefined,
		linearTo,
		width = '50'
	} = $props();
	let isDesktop = $state(false);

	onMount(() => {
		const mediaMedium = window.matchMedia('(min-width: 768px)');

		isDesktop = mediaMedium.matches;

		const handleMediaChange = (event: any) => {
			isDesktop = event.matches;
			console.log('desktop ', isDesktop);
		};

		mediaMedium.addEventListener('change', handleMediaChange);

		return () => {
			mediaMedium.removeEventListener('change', handleMediaChange);
		};
	});

	let sanitizedLinearTo: orientation = $derived(linearTo ?? 'l');

	const layoutConfig: Record<
		string,
		{ desktop: string; mobile: string; anchor: string; content: string }
	> = {
		r: { desktop: 'md:bg-linear-to-l', mobile: 'bg-linear-to-l', anchor: 'left', content: 'right' },
		l: { desktop: 'md:bg-linear-to-r', mobile: 'bg-linear-to-r', anchor: 'right', content: 'left' },
		t: { desktop: 'md:bg-linear-to-t', mobile: 'bg-linear-to-t', anchor: 'top', content: 'bottom' },
		b: { desktop: 'md:bg-linear-to-b', mobile: 'bg-linear-to-b', anchor: 'bottom', content: 'top' }
	};

	const textAlignment = {
		l: 'start',
		r: 'end',
		t: 'center',
		b: 'center'
	};
</script>

<div class="flex flex-col font-sans text-sm">
	<Section class="relative flex-row items-stretch">
		<div
			class="relative z-10 order-0 flex h-64 w-full flex-col justify-center bg-cover bg-center md:w-(--banner-width)"
			style="background-image:url({backgroundImage}); --banner-width: {width}%; {layoutConfig[
				sanitizedLinearTo
			].anchor}: 0;"
		>
			<div
				class="absolute inset-y-0 {layoutConfig['t']
					.mobile} min-w-full from-background to-transparent md:w-(--banner-width) {layoutConfig[
					sanitizedLinearTo
				].desktop}"
				style="{layoutConfig[sanitizedLinearTo].anchor}: 0;"
			></div>

			<div class="relative z-20 flex p-8 md:justify-start">
				{#if avatarImage !== undefined}
					<Avatar.Root class="h-48 w-48">
						<Avatar.Image src={avatarImage} alt="Profile Bearer" class="border-4 border-accent" />
						<Avatar.Fallback>SL</Avatar.Fallback>
					</Avatar.Root>
				{/if}
			</div>
		</div>
		{#if isDesktop}
			<div
				class="relative z-20 mx-4 flex-1 self-start {sanitizedLinearTo === 'l' ? '-order-1' : ''}"
				style="
					text-align:{textAlignment[sanitizedLinearTo]}; max-width:calc(100% - 10% - {width}%); "
			>
				<h1 class="font-mono text-2xl font-bold tracking-tight text-foreground lg:text-3xl">
					{title}
				</h1>
				<p class="pb-4 text-sm text-muted-foreground">
					{subText}
				</p>
				<p class="max-w-xl text-lg text-foreground">
					{description}
				</p>
				{@render children?.()}
			</div>
		{/if}
	</Section>
	{#if !isDesktop}
		<Accordion.Root type="single" class="px-4">
			<Accordion.Item>
				<Accordion.Trigger class="-gap-2 flex flex-col!">
					<h1 class="font-mono text-4xl font-bold tracking-tight text-foreground lg:text-5xl">
						{title}
					</h1>
					<p class="pb-4 text-sm text-muted-foreground">
						{subText}
					</p>
				</Accordion.Trigger>
				<Accordion.Content>
					<p class="max-w-xl text-lg text-foreground">
						{description}
					</p>
					{@render children?.()}
				</Accordion.Content>
			</Accordion.Item>
		</Accordion.Root>
	{/if}
</div>
