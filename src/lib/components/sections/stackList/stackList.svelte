<script lang="ts">
	import Section from '$lib/components/layouts/section/section.svelte';

	let { data } = $props();
</script>

<Section>
	<h1 class="self-center pt-8 text-xl font-bold tracking-tight text-foreground md:ps-12">
		I work using these amazing tools and frameworks...
	</h1>
	<div class="mx-16 flex grow flex-wrap justify-center gap-8 md:gap-4">
		{#each data as stacklings}
			<div class="flex h-24 flex-col items-center justify-center gap-2 md:flex-row">
				<a href={stacklings.media_url}>
					<div class={['flex h-24 w-24 items-center justify-center rounded-[4rem] border p-4']}>
						<img
							src={stacklings.media_logo}
							class="bg-backgound h-16 w-16 object-contain shadow-sm"
							alt=""
						/>
					</div>
				</a>
			</div>
		{/each}
	</div>
</Section>
