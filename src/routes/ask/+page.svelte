<script lang="ts">
	import type { PageData } from './$types';
	import MessageForm from './messageForm.svelte';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>Feedback For The Site Owner</title>
</svelte:head>

<MessageForm form={data.form} />
