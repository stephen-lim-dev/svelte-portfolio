<script lang="ts">
	import IconMediaContainer from '$lib/components/layouts/iconMediaContainer/iconMediaContainer.svelte';
	import Section from '$lib/components/layouts/section/section.svelte';

	let { data } = $props();
</script>

<IconMediaContainer
	displayText="I work with these amazing <span style=color:var(--primary);>tools</span> and <span style=color:var(--secondary);>frameworks</span>."
	{data}
></IconMediaContainer>
