<script lang="ts">
	import * as Avatar from '$lib/components/ui/avatar';
	import AvatarImage from '$lib/components/ui/avatar/avatar-image.svelte';
	import { Media } from '$lib/components/ui/item';
	import { MediaQuery } from 'svelte/reactivity';
	let fetchedData = [
		{
			tech_name: 'Laravel',
			tech_url: 'to/Laravel/FrontPage',
			tech_logo_url:
				'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Laravel.svg/250px-Laravel.svg.png'
		},
		{
			tech_name: 'Svelte',
			tech_url: 'to/Svelte/FrontPage',
			tech_logo_url:
				'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Svelte_Logo.svg/120px-Svelte_Logo.svg.png'
		},
		{
			tech_name: 'Java',
			tech_url: 'to/Java/FrontPage',
			tech_logo_url:
				'https://upload.wikimedia.org/wikipedia/en/thumb/3/30/Java_programming_language_logo.svg/250px-Java_programming_language_logo.svg.png'
		},
		{
			tech_name: 'C#',
			tech_url: 'to/CSharp/FrontPage',
			tech_logo_url:
				'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/C_Sharp_Logo_2023.svg/250px-C_Sharp_Logo_2023.svg.png'
		},
		{
			tech_name: 'HTML',
			tech_url: 'to/HTML/FrontPage',
			tech_logo_url:
				'https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/HTML5_logo_and_wordmark.svg/250px-HTML5_logo_and_wordmark.svg.png'
		},
		{
			tech_name: 'CSS',
			tech_url: 'to/CSS/FrontPage',
			tech_logo_url:
				'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Official_CSS_Logo.svg/120px-Official_CSS_Logo.svg.png'
		},
		{
			tech_name: 'JavaScript',
			tech_url: 'to/JavaScript/FrontPage',
			tech_logo_url: 'https://www.w3schools.com/js/img_javascript_480.jpg'
		},
		{
			tech_name: 'PHP',
			tech_url: 'to/PHP/FrontPage',
			tech_logo_url:
				'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/250px-PHP-logo.svg.png'
		},
		{
			tech_name: 'Tailwind CSS',
			tech_url: 'to/TailwindCSS/FrontPage',
			tech_logo_url: 'https://www.luisllamas.es/img/tailwind-icon.svg'
		},
		{
			tech_name: 'Livewire',
			tech_url: 'to/Livewire/FrontPage',
			tech_logo_url: 'https://icon.icepanel.io/Technology/svg/Livewire.svg'
		},
		{
			tech_name: 'AlpineJS',
			tech_url: 'to/AlpineJS/FrontPage',
			tech_logo_url: 'https://icon.icepanel.io/Technology/png-shadow-512/Alpine.js.png'
		}
	];
	//'Livewire', 'Alpine'
	let siteStack = ['Laravel', 'Svelte', 'HTML', 'CSS', 'JavaScript', 'PHP', 'Tailwind CSS'];
	let firstPoweredByIndex = fetchedData.findIndex((stack) => siteStack.includes(stack.tech_name));

	let medium = new MediaQuery('min-width: 48rem');
</script>

<section class="my-4 flex min-w-screen flex-col gap-6 border pb-4 text-center md:text-left">
	<h1 class="self-center pt-8 text-xl font-bold tracking-tight text-foreground md:ps-12">
		I work using these amazing tools and frameworks...
	</h1>
	<div class="mx-16 flex grow flex-wrap justify-center gap-8 md:gap-4">
		{#each fetchedData as stacklings, index}
			{@const powersSite = siteStack.includes(stacklings.tech_name)}
			<div class="flex h-24 flex-col items-center justify-center gap-2 md:flex-row">
				{#if index === firstPoweredByIndex}
					<p class="self-center text-sm font-semibold text-primary">
						<span>Powers this site</span>
						{medium.current ? '→' : ''}
					</p>
				{/if}
				<div
					class={[
						'flex h-24 w-24 items-center justify-center rounded-[4rem] border p-4',
						powersSite ? 'border-6' : ''
					]}
				>
					<img
						src={stacklings.tech_logo_url}
						class="bg-backgound h-16 w-16 object-contain shadow-sm"
						alt=""
					/>
				</div>
			</div>
		{/each}
	</div>
</section>
