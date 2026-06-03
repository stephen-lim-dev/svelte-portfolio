<script lang="ts">
	import Section from '../section/section.svelte';
	import Hoverpop from '../iconClickInteractions/hoverpop.svelte';

	let { displayText, data } = $props();
</script>

<Section>
	<h1 class="self-center pt-8 text-xl font-bold tracking-tight text-foreground md:ps-12">
		{@html displayText}
	</h1>
	<div class="mx-16 flex grow flex-wrap justify-center gap-8 md:gap-4">
		{#each data as { media_name, media_url, media_desc, media_logo, extra = '', category }}
			<div class="flex h-24 flex-col items-center justify-center gap-2 md:flex-row">
				<div
					class={[
						'flex h-24 w-24 cursor-pointer items-center justify-center rounded-[4rem] border p-4 transition-all hover:border-secondary'
					]}
				>
					<Hoverpop
						{media_name}
						{media_url}
						{media_desc}
						{media_logo}
						{extra}
						{category}
						popoverOnly={true}
					/>
				</div>
			</div>
		{/each}
	</div>
</Section>
