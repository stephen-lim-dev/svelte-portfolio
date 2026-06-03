<script lang="ts">
	import type { PageProps } from './$types';
	import PrimaryContacts from '$lib/components/sections/contacts/primaryContacts.svelte';
	import Section from '$lib/components/layouts/section/section.svelte';
	import * as Table from '$lib/components/ui/table';
	import * as Popover from '$lib/components/ui/popover';
	import * as HoverCard from '$lib/components/ui/hover-card';
	import * as Avatar from '$lib/components/ui/avatar';
	import { MediaQuery } from 'svelte/reactivity';
	import Hoverpop from '$lib/components/layouts/iconClickInteractions/hoverpop.svelte';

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
	<title>Where To Contact</title>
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
			{#each data.media as { media_name, media_desc, media_logo, media_url, extra, category }}
				<Table.Row class="[&>td]:border">
					<Table.Cell>
						{media_name}
					</Table.Cell>
					<Table.Cell class="max-h-16">
						<Hoverpop
							{media_name}
							{media_desc}
							{media_logo}
							{media_url}
							{extra}
							{category}
							useExtra
							darkInvert
						/>
					</Table.Cell>
				</Table.Row>
			{/each}
		</Table.Body>
	</Table.Root>
</Section>
