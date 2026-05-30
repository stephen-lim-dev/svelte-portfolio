<script>
	let { data } = $props();
	console.log('Browser Console:', data.media);
</script>

<!-- The Ground Truth Dump -->
<pre class="text-white">
	{JSON.stringify(data, null, 2)}
</pre>

<ul>
	{#each data.media as media}
		<li>{media.media_name}</li>
	{/each}
</ul>
