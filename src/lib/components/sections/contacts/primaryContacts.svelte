<script lang="ts">
	import Section from '$lib/components/layouts/section/section.svelte';
	import githubSvgString from '$lib/assets/images/github.svg?raw';
	import emailSvgString from '$lib/assets/images/email.svg?raw';
	import facebookSvgString from '$lib/assets/images/facebook.svg?raw';
	import linkedinSvgString from '$lib/assets/images/linkedin.svg?raw';
	import Svg from '$lib/components/layouts/svg/svg.svelte';

	let svgList = [
		{
			link: 'https://www.facebook.com/terracrafterz/',
			rawSvg: facebookSvgString
		},
		{
			link: 'mailto:limstephen853@gmail.com',
			rawSvg: emailSvgString
		},
		{
			link: 'https://github.com/stephen-lim-dev',
			rawSvg: githubSvgString
		},
		{
			link: 'https://www.linkedin.com/in/stephen-lim-dev/',
			rawSvg: linkedinSvgString
		}
	];
</script>

<Section class="flex-col items-center justify-center border px-4 py-24 text-center">
	<h1 class="font-mono text-4xl font-bold">Got any ideas? We'll build them together!</h1>
	<p class="text-center text-muted-foreground">
		I'm current accepting internship programs and full-stack freelance website commissions. <br />
		Contact me through any of these channels.
	</p>
	<div class="flex gap-8">
		{#each svgList as svg}
			<Svg link={svg.link} rawSvg={svg.rawSvg}></Svg>
		{/each}
	</div>
</Section>
