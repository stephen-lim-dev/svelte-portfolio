<script lang="ts">
	import Separator from '$lib/components/ui/separator/separator.svelte';
	import QuestionAnswer from '$lib/components/sections/qa/questionAnswer.svelte';
	import RandomRevelry from '$lib/components/sections/revelry/randomRevelry.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>About Myself</title>
</svelte:head>

<QuestionAnswer />
<Separator></Separator>
<RandomRevelry data={data.media} />
