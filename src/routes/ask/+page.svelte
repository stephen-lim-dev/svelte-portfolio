<script lang="ts">
	import type { PageData } from './$types';
	import MessageForm from './messageForm.svelte';

	let { data }: { data: PageData } = $props();
</script>

<MessageForm form={data.form} />
