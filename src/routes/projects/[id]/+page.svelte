<script lang="ts">
	import Section from '$lib/components/layouts/section/section.svelte';
	import Badge from '$lib/components/ui/badge/badge.svelte';
	import Separator from '$lib/components/ui/separator/separator.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let project = $derived(data.projects);

	let timeFormat = new Intl.DateTimeFormat('en-US', {
		timeZone: 'Asia/Manila',
		year: 'numeric',
		month: 'long',
		day: '2-digit',
		hour: '2-digit',
		minute: '2-digit'
	});
</script>

<svelte:head>
	<title>Overview of {project.project_name}</title>
</svelte:head>

<Section class="grid! grid-cols-1 gap-4 border md:grid-cols-2">
	<div class="flex flex-col gap-4">
		<img src={project.project_preview_url} alt="Preview of {project.project_name}." />
		<p class="text-sm text-muted-foreground">Preview of {project.project_name}.</p>
		<Separator class="my-2"></Separator>
		{#if project.project_url}
			<p class="text-muted-foreground italic">
				Check it out at: <a href={project.project_url}>
					<span class="cursor-pointer underline">{project.project_url}</span>
				</a>
			</p>
		{/if}
		<p class="text-muted-foreground italic">
			Check out the source code at: <a href={project.project_repo}>
				<span class="cursor-pointer underline">{project.project_repo}</span>
			</a>
		</p>
	</div>
	<div class="flex flex-col">
		<h1 class="text-2xl">{project.project_name}</h1>
		<div class="flex gap-2">
			{#each project.project_stack as stacklings}
				<Badge>{stacklings.tech}</Badge>
			{/each}
		</div>
		<Separator class="my-2"></Separator>
		<div class="text-sm/loose whitespace-pre-wrap">{project.project_desc}</div>
		<Separator class="my-2"></Separator>
		<p class="text-right text-muted-foreground italic">
			Added to archives at: {timeFormat.format(new Date(project.created_at).getTime())}
		</p>
	</div>
</Section>
