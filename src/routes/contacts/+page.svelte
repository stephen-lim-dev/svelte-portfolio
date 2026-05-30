<script lang="ts">
	import type { PageProps } from './$types';
	import PrimaryContacts from '$lib/components/sections/contacts/primaryContacts.svelte';
	import Section from '$lib/components/layouts/section/section.svelte';
	import * as Table from '$lib/components/ui/table';
	import * as Popover from '$lib/components/ui/popover';
	import * as HoverCard from '$lib/components/ui/hover-card';
	import * as Avatar from '$lib/components/ui/avatar';
	import { MediaQuery } from 'svelte/reactivity';

	let { data } = $props();
	let hasMouse = new MediaQuery('(hover: hover) and (pointer: fine)');
	let fetchedContactData = [
		{
			media_name: 'Instagram',
			media_url: 'https://www.instagram.com/terrawaslost/',
			media_logo:
				'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Instagram_icon.png/960px-Instagram_icon.png',
			media_desc: 'desc',
			extra:
				'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Instagram_icon.png/960px-Instagram_icon.png',
			category: 'contact'
		},
		{
			media_name: 'minecraft',
			media_url: 'to/minecraft/FrontPage',
			media_logo: 'to/minecraft/Logo',
			media_desc: 'desc',
			extra: 'desc',
			category: 'contact'
		}
	];
</script>

<svelte:head>
	<title>Contact Details</title>
</svelte:head>

<PrimaryContacts />
<Section class="items-center">
	<h1 class="font-mono text-2xl">
		...or consider <span class="text-secondary">these other channels</span>
	</h1>
	<Table.Root class="border">
		<Table.Header>
			<Table.Row>
				<Table.Head>Channel</Table.Head>
				<Table.Head class="text-center"
					>Channel Link <br />
					<span class="text-xs text-muted-foreground"
						>Preview By {hasMouse ? 'Hovering' : 'Tapping'}</span
					>
				</Table.Head>
			</Table.Row>
		</Table.Header>
		<Table.Body>
			{#each data.media as contacts}
				<Table.Row class="[&>td]:border">
					<Table.Cell>
						{contacts.media_name}
					</Table.Cell>
					<Table.Cell class="bg-foreground/30">
						{#if hasMouse.current === true}
							<HoverCard.Root>
								<HoverCard.Trigger target="_blank" class="h-8 w-1/3">
									<img src={contacts.extra} alt="" srcset="" class="m-auto h-12" />
								</HoverCard.Trigger>
								<HoverCard.Content>
									<div class="flex justify-between space-x-4">
										<Avatar.Root>
											<Avatar.Image src={contacts.media_logo} />
											<Avatar.Fallback>ML</Avatar.Fallback>
										</Avatar.Root>
										<div class="space-y-1">
											<h4 class="text-sm font-semibold">{contacts.media_name}</h4>
											<p class="text-sm">{contacts.media_desc}</p>
											<a href={contacts.media_url} class="underline">Visit site &rarr;</a>
										</div>
									</div>
								</HoverCard.Content>
							</HoverCard.Root>
						{:else}
							<Popover.Root>
								<Popover.Trigger class="">
									<img src={contacts.extra} alt="" srcset="" class="mx-auto h-8" />
								</Popover.Trigger>
								<Popover.Content>
									<div class="flex flex-col justify-between space-x-4">
										<Avatar.Root>
											<Avatar.Image src={contacts.media_logo} />
											<Avatar.Fallback>ML</Avatar.Fallback>
										</Avatar.Root>
										<div class="space-y-1">
											<h4 class="text-sm font-semibold">{contacts.media_name}</h4>
											<p class="text-sm">{contacts.media_desc}</p>
											<a href={contacts.media_url} class="self-end underline">Visit site &rarr;</a>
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
