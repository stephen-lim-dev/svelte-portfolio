<script lang="ts">
	import { page } from '$app/state';
	import ProfileSection from '$lib/components/sections/profile/profileSection.svelte';
	import ProjectCarousel from '$lib/components/sections/projects/projectCarousel.svelte';
	import StackList from '$lib/components/sections/stackList/stackList.svelte';
</script>

<!--TODO: Landing page
	because they need to see your page first
	oh and actually design something sane, thanks
-->

<ProfileSection />
<ProjectCarousel />
<StackList />
