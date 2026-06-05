<script lang="ts">
	import Separator from '$lib/components/ui/separator/separator.svelte';
	import Section from '$lib/components/layouts/section/section.svelte';
	import Banner from '$lib/components/layouts/banner/banner.svelte';
	import flourish from '$lib/assets/images/flourish.svg?raw';
	import * as Table from '$lib/components/ui/table';
	import pageruleEnd from '$lib/assets/images/pageruleEnd.svg?raw';
	import { MediaQuery } from 'svelte/reactivity';
	import * as HoverCard from '$lib/components/ui/hover-card';
	import * as Popover from '$lib/components/ui/popover';
	import * as Avatar from '$lib/components/ui/avatar';
	import Hoverpop from '$lib/components/layouts/iconClickInteractions/hoverpop.svelte';
	import IconMediaContainer from '$lib/components/layouts/iconMediaContainer/iconMediaContainer.svelte';

	let { data } = $props();

	let hasMouse = new MediaQuery('(hover: hover) and (pointer: fine)');
	//basically media query for interactions, if person has mouse, output true

	let fetchedGameData = $derived(data.filter((game: any) => game.category === 'Game'));
	let fetchedInterestsData = $derived(
		data.filter((interest: any) => interest.category === 'Interest')
	);
</script>

<Section class=" flex-row items-center justify-center gap-2 border-y md:text-center!">
	<div class="[&>svg]:h-12 [&>svg]:w-auto md:[&>svg]:h-28 [&>svg>path]:fill-accent-foreground!">
		{@html flourish}
	</div>
	<p class=" font-serif md:text-4xl">Random Revelry</p>
	<div
		class="-scale-x-100 [&>svg]:h-12 [&>svg]:w-auto md:[&>svg]:h-28 [&>svg>path]:fill-accent-foreground!"
	>
		{@html flourish}
	</div>
</Section>
<Separator></Separator>
<Banner
	title="Philosophies Worth Noting"
	subText="Quote #1"
	backgroundImage="https://upload.wikimedia.org/wikipedia/en/thumb/2/27/Technoblade.jpg/250px-Technoblade.jpg"
	width="25"
	linearTo="l"
>
	“I think Skyblock at its core is the ultimate challenge in resource management. You spawn on a
	tiny island in an empty universe. All you have is a tree, some supplies and some dirt to stand on.
	You have to treasure EVERY dirt block, because if one falls into the void, there's no way to
	replace it and as you carefully navigate your absurd circumstance, you gain a new appreciation for
	the few things you have as you meticulously use them to their fullest effect. With nothing but
	some ice, lava and saplings you slowly transform this empty expanse into a world of your very own.
	Skyblock teaches us that no matter how ridiculous the odds may seem, within us resides the power
	to overcome these challenges and achieve something beautiful. That one day, we'll look back at
	where we started and be amazed by how far we've come.” <br /> - Technoblade, Minecraft Content
	Creator
	<Separator class="my-2"></Separator>
	For most of my life, I have been using only two workstations; a very old HP laptop from the mid-2010s
	staying alive until 2022, and a lower-spec'd laptop due to budget constraints. Working with these restrictions
	gave me a deep appreciation for working within my boundaries, even if I have to try outlandish solutions
	for it to work.
</Banner>
<Separator></Separator>
<Banner
	subText="Quote #2"
	backgroundImage="https://static.wikia.nocookie.net/houkai-star-rail/images/1/12/Character_Trailblazer_%28M%29_Destruction_Splash_Art.png/revision/latest/scale-to-width-down/1000?cb=20230501005733"
	width="25"
	linearTo="l"
>
	“When there is the chance to make a choice, make one that you know you won't regret..." <br /> -
	Trailblazer, main character of Honkai: Star Rail
	<Separator class="my-2"></Separator>
	Any important personal decisions is driven by this line. If I have to decide upon something, I'd like
	for it to come with as much relief for me and others as possible.
</Banner>
<Separator></Separator>
<IconMediaContainer
	displayText="The Things I <span style=color:var(--secondary);text-decoration:underline;>Game</span> With (In No Particular Order)"
	data={fetchedGameData}
/>
<Separator></Separator>
<Section class="items-center">
	<h1 class="pt-8 text-xl font-bold tracking-tight text-foreground md:ps-12">
		Please Contact Me If You Like:
	</h1>
	<Table.Root class="mx-auto max-w-2/3 border">
		<Table.Header>
			<Table.Row>
				<Table.Head>Interest Name</Table.Head>
				<Table.Head class="w-1/2">
					Interest Preview {@html hasMouse.current ? '' : '<br />'} ({hasMouse.current
						? 'Hover'
						: 'Tap'} for details...)
				</Table.Head>
			</Table.Row>
		</Table.Header>
		<Table.Body>
			{#each fetchedInterestsData as { media_name, media_url, media_desc, media_logo, extra = '', category }}
				<Table.Row class="[&>td]:border">
					<Table.Cell>
						{media_name}
					</Table.Cell>
					<Table.Cell>
						<Hoverpop {media_name} {media_url} {media_desc} {media_logo} {extra} {category} />
					</Table.Cell>
				</Table.Row>
			{/each}
		</Table.Body>
	</Table.Root>
</Section>
<Section class=" flex-col items-center justify-center gap-2 border-y md:text-center!">
	<div class="[&>svg]:h-8 [&>svg]:w-auto md:[&>svg]:h-24 [&>svg>g>g]:fill-accent-foreground!">
		{@html pageruleEnd}
	</div>
	<p class=" font-serif md:text-2xl">- That is all for Stephen Lim... -</p>
	<div
		class="-scale-x-100 [&>svg]:h-8 [&>svg]:w-auto md:[&>svg]:h-24 [&>svg>g>g]:fill-accent-foreground!"
	>
		{@html pageruleEnd}
	</div>
</Section>
<Separator></Separator>
