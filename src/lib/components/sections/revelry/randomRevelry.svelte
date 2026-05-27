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

	let hasMouse = new MediaQuery('(hover: hover) and (pointer: fine)');
	//basically media query for interactions, if person has mouse, output true

	let fetchedGameData = [
		{
			media_name: 'minecraft',
			media_url: 'to/minecraft/FrontPage',
			media_logo: 'to/minecraft/Logo',
			media_desc: 'desc',
			extra: 'desc',
			category: 'game'
		},
		{
			media_name: 'terraria',
			media_url: 'to/terraria/FrontPage',
			media_logo: 'to/terraria/Logo',
			media_desc: 'desc',
			extra: 'desc',
			category: 'game'
		}
	];
	let fetchedInterestsData = [
		{
			media_name: 'a state of trance',
			media_url: 'https://www.astateoftrance.com/home/',
			media_logo:
				'https://d1yjjnpx0p53s8.cloudfront.net/styles/logo-thumbnail/s3/022011/a_state_of_trance.png?itok=RPW_YPvk',
			media_desc: 'Trance Radio Show from the Netherlands',
			extra: 'https://i.ytimg.com/vi/EFLTCTcv7Ac/hqdefault.jpg',
			category: 'interests'
		},
		{
			media_name: 'state SMP',
			media_url: 'to/stateSMP/FrontPage',
			media_logo: 'to/stateSMP/Logo',
			media_desc: 'desc',
			extra: 'https://i.ytimg.com/vi/EFLTCTcv7Ac/hqdefault.jpg',
			category: 'interests'
		}
	];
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
<Section>
	<h1 class="self-center pt-8 text-xl font-bold tracking-tight text-foreground md:ps-12">
		The Things I <span class="text-secondary">Game</span> With, In No Particular Order
	</h1>
	<div class="mx-16 flex grow flex-wrap justify-center gap-8 md:gap-4">
		{#each fetchedGameData as gamelings}
			<div class="flex h-24 flex-col items-center justify-center gap-2 md:flex-row">
				<div class={['flex h-24 w-24 items-center justify-center rounded-[4rem] border p-4']}>
					<img
						src={gamelings.media_logo}
						class="bg-backgound h-16 w-16 object-contain shadow-sm"
						alt=""
					/>
				</div>
			</div>
		{/each}
	</div>
</Section>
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
			{#each fetchedInterestsData as interests}
				<Table.Row class="[&>td]:border">
					<Table.Cell>
						{interests.media_name}
					</Table.Cell>
					<Table.Cell>
						{#if hasMouse.current === true}
							<HoverCard.Root>
								<HoverCard.Trigger target="_blank" class="w-1/3">
									<img src={interests.extra} alt="" srcset="" class="h-8 md:h-16" />
								</HoverCard.Trigger>
								<HoverCard.Content>
									<div class="flex justify-between space-x-4">
										<Avatar.Root>
											<Avatar.Image src={interests.media_logo} />
											<Avatar.Fallback>ML</Avatar.Fallback>
										</Avatar.Root>
										<div class="space-y-1">
											<h4 class="text-sm font-semibold">{interests.media_name}</h4>
											<p class="text-sm">{interests.media_desc}</p>
											<a href={interests.media_url} class="underline">Visit site &rarr;</a>
										</div>
									</div>
								</HoverCard.Content>
							</HoverCard.Root>
						{:else}
							<Popover.Root>
								<Popover.Trigger class="w-1/3">
									<img src={interests.extra} alt="" srcset="" class="h-8 md:h-16" />
								</Popover.Trigger>
								<Popover.Content>
									<div class="flex flex-col justify-between space-x-4">
										<Avatar.Root>
											<Avatar.Image src={interests.media_logo} />
											<Avatar.Fallback>ML</Avatar.Fallback>
										</Avatar.Root>
										<div class="space-y-1">
											<h4 class="text-sm font-semibold">{interests.media_name}</h4>
											<p class="text-sm">{interests.media_desc}</p>
											<a href={interests.media_url} class="self-end underline">Visit site &rarr;</a>
										</div>
									</div>
								</Popover.Content>
							</Popover.Root>
						{/if}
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
