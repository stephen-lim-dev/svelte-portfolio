<script lang="ts">
	import * as Card from '$lib/components/ui/card';
	import * as Carousel from '$lib/components/ui/carousel';
	import Autoplay from 'embla-carousel-autoplay';
	import { Badge } from '$lib/components/ui/badge/index';
	// import fadeBackground from '$lib/assets/images/fadeBackground.jpg';
	import Section from '$lib/components/layouts/section/section.svelte';

	let { data } = $props();
</script>

<!--
- this file controls the project display area in the main page
-->
<Section class="items-center md:flex-col">
	<h1 class="pt-8 text-4xl font-bold tracking-tight text-foreground md:ps-12 lg:text-5xl">
		Here's what I've built so far...
	</h1>
	<Carousel.Root
		class="mx-auto w-full max-w-xs md:max-w-4xl"
		plugins={[
			Autoplay({
				delay: 2000
			})
		]}
	>
		<Carousel.Content class="-ml-4">
			{#each data as projectInfo}
				<Carousel.Item class="basis-xs pl-4 md:basis-md">
					<a href="/projects/{projectInfo.id}">
						<Card.Root
							class="flex h-full w-72 flex-col overflow-hidden border transition-colors hover:border-primary md:w-96"
						>
							<Card.Content class="flex flex-col items-start gap-2 pt-4">
								<div
									class="flex w-full items-center justify-center rounded-md bg-background text-sm text-secondary-foreground shadow-inner"
								>
									<img
										src={projectInfo.project_preview_url}
										alt="Preview image of {projectInfo.project_name}"
										class=" h-48 rounded-2xl object-cover"
									/>
								</div>
							</Card.Content>
							<Card.Content class="grow">
								<Card.Header>
									<Card.Title class="text-xl font-bold tracking-tight">
										{projectInfo.project_name}
									</Card.Title>
									<Card.Description>
										{projectInfo.project_short_desc}
									</Card.Description>
								</Card.Header>
							</Card.Content>
							<Card.Footer class="flex flex-wrap justify-end gap-2 pt-4">
								{#each projectInfo.project_stack as stacklings}
									<Badge variant="secondary">{stacklings.tech}</Badge>
								{/each}
							</Card.Footer>
						</Card.Root>
					</a>
				</Carousel.Item>
			{/each}
		</Carousel.Content>
	</Carousel.Root>
</Section>
