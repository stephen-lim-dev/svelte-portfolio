<script lang="ts">
	import Section from '$lib/components/layouts/section/section.svelte';
	import githubSvgString from '$lib/assets/images/github.svg?raw';
	import emailSvgString from '$lib/assets/images/email.svg?raw';
	import facebookSvgString from '$lib/assets/images/facebook.svg?raw';
	import linkedinSvgString from '$lib/assets/images/linkedin.svg?raw';
</script>

<Section class="flex-col items-center justify-center border px-4 py-24 text-center">
	<h1 class="font-mono text-4xl font-bold">Got any ideas? We'll build them together!</h1>
	<p class="text-center text-muted-foreground">
		I'm current accepting internship programs and full-stack freelance websites. <br />
		Contact me through any of these channels.
	</p>
	<div class="flex gap-8">
		<a
			href="https://www.facebook.com/terracrafterz/"
			class="[&>svg]:h-8 [&>svg]:w-8 md:[&>svg]:h-16 md:[&>svg]:w-16 [&>svg>path]:fill-accent-foreground"
		>
			{@html facebookSvgString}</a
		>
		<a
			href="mailto:limstephen853@gmail.com"
			class="[&>svg]:h-8 [&>svg]:w-8 md:[&>svg]:h-16 md:[&>svg]:w-16 [&>svg>path]:stroke-accent-foreground [&>svg>rect]:stroke-accent-foreground"
		>
			{@html emailSvgString}</a
		>
		<a
			href="https://github.com/stephen-lim-dev"
			class="[&>svg]:h-8 [&>svg]:w-8 [&>svg]:fill-accent-foreground md:[&>svg]:h-16 md:[&>svg]:w-16"
		>
			{@html githubSvgString}
		</a>
		<a
			href="https://www.linkedin.com/in/stephen-lim-dev/"
			class="[&>svg]:h-8 [&>svg]:w-8 md:[&>svg]:h-16 md:[&>svg]:w-16 [&>svg>path]:fill-accent-foreground!"
		>
			{@html linkedinSvgString}
		</a>
	</div>
</Section>
