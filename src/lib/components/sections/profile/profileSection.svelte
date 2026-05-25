<script lang="ts">
	import * as Avatar from '$lib/components/ui/avatar';
	import fadeBackground from '$lib/assets/images/fadeBackground.jpg';
	import { PUBLIC_PORTFOLIO_OWNER_NAME, PUBLIC_PORTFOLIO_NICKS } from '$env/static/public';

	let [nick1, nick2] = PUBLIC_PORTFOLIO_NICKS.split(',');
</script>

<!--
- this file controls the profile section of the main page 
-->
<section
	class="my-4 flex min-w-screen flex-col-reverse items-stretch justify-evenly gap-6 border text-center md:flex-row md:text-left"
>
	<div class="mx-4 pt-4 md:ml-8 md:pt-8">
		<h1 class="text-4xl font-bold tracking-tight text-foreground lg:text-5xl">
			Hi, I'm <span class="text-primary">{PUBLIC_PORTFOLIO_OWNER_NAME}</span>
		</h1>
		<p class="pb-4 text-sm text-muted-foreground">
			...also goes by <span class="font-serif text-accent-foreground">{nick1}</span> and
			<span class="font-serif text-accent-foreground">{nick2}</span>
		</p>
		<p class="max-w-xl text-lg text-foreground">
			A Backend-focused developer specializing in <span class="font-mono">Svelte</span>
			and <span class="font-mono">Laravel</span> web applications.
		</p>
		<blockquote
			class="my-6 flex flex-col border-x-2 text-sm text-muted-foreground md:flex-row md:border-e-0 md:ps-6"
			cite=""
		>
			<svg
				class="text-heading mb-4 h-9 w-9 self-center md:self-start"
				aria-hidden="true"
				xmlns="http://www.w3.org/2000/svg"
				width="24"
				height="24"
				fill="none"
				viewBox="0 0 24 24"
				><path
					stroke="currentColor"
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M10 11V8a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1Zm0 0v2a4 4 0 0 1-4 4H5m14-6V8a1 1 0 0 0-1-1h-3a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1Zm0 0v2a4 4 0 0 1-4 4h-1"
				/></svg
			>
			<p class="italic">"Say it with me. Not. Even. Close."</p>
			<p class="self-center font-normal md:self-end">- Technoblade, Minecraft Content Creator</p>
		</blockquote>
	</div>
	<div
		class="relative flex min-w-screen flex-1 flex-col justify-center bg-cover bg-center md:min-w-0"
		style="background-image:url({fadeBackground});"
	>
		<div
			class="absolute inset-0 bg-linear-to-t from-background to-transparent md:bg-linear-to-r"
		></div>
		<div class="relative z-10 flex justify-center p-8 md:justify-start">
			<Avatar.Root class="h-48 w-48">
				<Avatar.Image
					src="https://scontent.fmnl30-3.fna.fbcdn.net/v/t39.30808-1/488469912_1834915470659762_1467854385909483535_n.jpg?stp=dst-jpg_s200x200_tt6&_nc_cat=108&ccb=1-7&_nc_sid=1d2534&_nc_eui2=AeFhRo6pJ1HM0NQKEs0h0cW1SG3E-20JXgxIbcT7bQleDGhi4fEni1enwtMYpFhwPIR5stqRHFVngD2UwoCZDICU&_nc_ohc=L8emIPdX0qoQ7kNvwFSEHan&_nc_oc=AdrucRwO8aaahOF50XnffBLXKof2EdnX9BcNqCZia18-eEPWXJRpWdEmpdFylcgzYwk&_nc_zt=24&_nc_ht=scontent.fmnl30-3.fna&_nc_gid=t7BKxyYwP3b80lIO-mlPhw&_nc_ss=7b2a8&oh=00_Af6LiU4oVXRxHdHu3QLBoZQBU4fEQKW7tKGbhiTTmZRZDg&oe=6A19B325"
					alt="Profile Bearer"
					class="border-4 border-accent"
				/>
				<Avatar.Fallback>SL</Avatar.Fallback>
			</Avatar.Root>
		</div>
	</div>
</section>

<!-- 		images side
 -->
