<script lang="ts">
	import * as Card from '$lib/components/ui/card';
	import * as Carousel from '$lib/components/ui/carousel';
	import Autoplay from 'embla-carousel-autoplay';
	import { Badge } from '$lib/components/ui/badge/index';
	import fadeBackground from '$lib/assets/images/fadeBackground.jpg';

	let fetchedData = [
		//to be replaced by a database api call
		{
			project_name: 'Awesome Project',
			project_short_description: 'Description of Awesome Project 1',
			project_stack: ['laravel'],
			is_active: false,
			project_image_url: 'spatieMediaLibrary/imageUrl',
			project_url: 'to/this'
		},
		{
			project_name: 'Mediocre Useful Project 2',
			project_short_description: 'Description of Mediocre Useful Project 2',
			project_stack: ['laravel', 'livewire'],
			is_active: false,
			project_image_url: 'spatieMediaLibrary/imageUrl',
			project_url: 'to/that'
		},
		{
			project_name: 'Resume-Driven Project 3',
			project_short_description: 'Description of Resume-Driven Project 3',
			project_stack: ['sveltekit', 'laravel'],
			is_active: true,
			project_image_url: 'spatieMediaLibrary/imageUrl',
			project_url: 'to/somewhere'
		}
	];
</script>

<!--
- this file controls the project display area in the main page
-->
<section
	class="mb-4 flex min-w-screen flex-col items-center justify-evenly gap-6 border text-center md:flex-row md:text-left"
>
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
			{#each fetchedData as projectInfo}
				<Carousel.Item class="pl-4 md:basis-1/2 lg:basis-1/3">
					<a href={projectInfo.project_url}>
						<Card.Root
							class="flex h-full flex-col overflow-hidden transition-colors hover:border-primary"
						>
							<Card.Content class="flex flex-col items-start gap-2 pt-4">
								<div
									class="flex w-full items-center justify-center rounded-md bg-background text-sm text-secondary-foreground shadow-inner"
								>
									<img
										src={fadeBackground}
										alt="Preview image of {projectInfo.project_name}"
										class=" h-48 rounded-2xl object-cover"
									/>
								</div>
								{#if projectInfo.is_active}
									<Badge variant="default">In Progress!</Badge>
								{:else}
									<Badge variant="ghost" class="pointer-events-none"></Badge>
								{/if}
							</Card.Content>
							<Card.Content class="grow">
								<Card.Header>
									<Card.Title class="text-xl font-bold tracking-tight">
										{projectInfo.project_name}
									</Card.Title>
									<Card.Description>
										{projectInfo.project_short_description}
									</Card.Description>
								</Card.Header>
							</Card.Content>
							<Card.Footer class="flex flex-wrap justify-end gap-2 pt-4">
								{#each projectInfo.project_stack as stacklings}
									<Badge variant="secondary">{stacklings}</Badge>
								{/each}
							</Card.Footer>
						</Card.Root>
					</a>
				</Carousel.Item>
			{/each}
		</Carousel.Content>
	</Carousel.Root>
</section>
