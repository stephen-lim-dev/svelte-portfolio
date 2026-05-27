<script lang="ts">
	import Section from '$lib/components/layouts/section/section.svelte';
	import flourish1 from '$lib/assets/images/flourish1.svg?raw';
	import Separator from '$lib/components/ui/separator/separator.svelte';
	import Banner from '$lib/components/layouts/banner/banner.svelte';
</script>

<Section class=" flex-row items-center justify-center border-y md:text-center!">
	<div
		class="-scale-x-100 [&>svg]:h-12 [&>svg]:w-auto md:[&>svg]:h-36 [&>svg>path]:fill-accent-foreground!"
	>
		{@html flourish1}
	</div>
	<p class=" font-serif md:text-4xl">About Me</p>
	<div class="[&>svg]:h-12 [&>svg]:w-auto md:[&>svg]:h-36 [&>svg>path]:fill-accent-foreground!">
		{@html flourish1}
	</div>
</Section>
<Separator></Separator>
<Banner
	title="What are you?"
	subText="A small self introduction..."
	linearTo="r"
	backgroundImage="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/2e/66/49/spirit-island.jpg?w=1200&h=-1&s=1"
>
	I am a 4th-year college IT student from Philippine Christian University - Dasmariñas Campus. I
	build websites in my free time, like this one, and explore new technologies out of curiosity. I
	also prefer building my own tools for the job if I feel outsourced alternatives don't fit my
	current tooling standard.
</Banner>
<Separator></Separator>
<Banner
	title="What inspired you to take this journey?"
	subText="Origin story..."
	backgroundImage="https://www.webdesign.org/redesign/images/book-01-328x445.png"
	linearTo="l"
	width="25"
>
	Aside from general practicality, I enjoy writing code and solving problems, usually from my daily
	grievances, to make my life much simpler to navigate. It all started when I got my first laptop
	from my father's workplace. Seeing the possibilities of having your own personal computer, the
	things you can do with it, and access to the Internet made me consider a tech role in the future.
	The consideration only locked in when I got a book about simple HTML programming from a cousin's
	archive and trying everything inside for myself.
</Banner>
<Separator></Separator>
<Banner
	subText="The Minecraft moments..."
	backgroundImage="https://preview.redd.it/create-aeronautics-with-shaders-v0-p2djs47xjdwg1.png?width=640&crop=smart&auto=webp&s=b7c058ab3e01685a5f6a34f78c7caf5c9748695c"
	width="45"
	linearTo="l"
>
	About some time, I also discovered Minecraft, a sandbox game known for its massive community of
	builders, both using resources inside the game and outside through modifications (mods). During
	that era, I also tried building an experience for myself, whether it was building structures,
	messing with commands (and command blocks, the game's pseudo-programming element), installing and
	configuring mods to mesh with each other, or exploring possibilities within the online community
	through forums and servers. It was one of the fundamental experiences that inspired me to build
	things on a much grander scale, one where I get to connect with people, show them what I made, and
	helping them in the process.
</Banner>
<Separator></Separator>
<Banner
	title="What's your coding philosophy and current skill focus?"
	subText="Current professional career..."
	width="25"
	linearTo="r"
	backgroundImage="https://www.sync.com/hs-fs/hubfs/Imported_Blog_Media/file-organization-tree-2.png?width=1290&height=847&name=file-organization-tree-2.png"
>
	For reasons unknown, I tend to gravitate towards niche technologies if it satisfies my current
	predicament.
	<Separator class="my-2"></Separator>
	When I write code, I prefer a strict, organized structure to more easily find what I need. What I like
	about opinionated stacks is that they do most of the organization work for you, which leads me to Laravel.
	I discovered Laravel from a certain AWS Cloud Club captain during my second to third years after they
	suggested I learn a stack or two for a club position, alongside both React and Tailwind.
</Banner>
<Separator></Separator>
<Banner
	subText="Progressions, progressions..."
	backgroundImage="https://i.ytimg.com/vi/sVbEyFZKgqk/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBn3BTkVN2JNwttDCB17MW1iQA-QA"
	width="35"
	linearTo="r"
>
	Safe to say life had other plans that did not involve an officer position, but I gained enough
	exposure to industry standards that I gradually eased myself to learn anew, going from Tailwind
	for a friend's personal page, to PHP for most web projects in the first semester of 3rd year, and
	finally, to Laravel (with Livewire as front) for two major projects in the second semester.
</Banner>
<Separator></Separator>
<Banner
	subText="Organizational priority..."
	backgroundImage="https://www.invensislearning.com/blog/wp-content/uploads/2021/07/Resource-Optimization-Techniques-in-Project-Management-1068x552-1-696x360.jpg"
	width="25"
	linearTo="r"
>
	I also prefer small files scattered across the application. It's easier to manage multiple files
	with distinct different functions (albeit harder to move) than manage a monolithic file. For that
	reason, I decided to try out Svelte and its frontend framework, SvelteKit while only having
	foundational knowledge of JavaScript/TypeScript due to my PHP focus. The fact that I don't have to
	write heavy JS while also avoiding a performance-heavy environment (due to hardware restrictions)
	means I can focus more on the logic from the Laravel side while keeping the frontend crisp. I'm
	still currently learning Svelte, but it's becoming one of my go-to technology when I need to go
	full stack.
	<Separator class="my-2"></Separator>
	Now I just need to keep the <i>Inertia</i> going...
</Banner>
