<script lang="ts">
	import { page } from '$app/state';
	import PrimaryContacts from '$lib/components/sections/contacts/primaryContacts.svelte';
	import ProfileSection from '$lib/components/sections/profile/profileSection.svelte';
	import ProjectCarousel from '$lib/components/sections/projects/projectCarousel.svelte';
	import StackList from '$lib/components/sections/stackList/stackList.svelte';
	import Separator from '$lib/components/ui/separator/separator.svelte';
	let { data } = $props();
</script>

<svelte:head>
	<title>Landing Page: Stephen's Portfolio</title>
</svelte:head>

<!--TODO: Landing page
	because they need to see your page first
	oh and actually design something sane, thanks
-->

<ProfileSection />
<Separator class="my-4" />
<ProjectCarousel data={data.projects} />
<Separator class="my-4" />
<StackList data={data.media} />
<Separator class="my-4" />
<PrimaryContacts />
