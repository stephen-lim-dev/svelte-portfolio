<script lang="ts">
	let { link, rawSvg, ...rest } = $props();
</script>

<a
	href={link}
	class="text-accent-foreground transition-colors hover:text-accent [&>svg]:h-8 [&>svg]:w-8 md:[&>svg]:h-16 md:[&>svg]:w-16 {rest.class}"
>
	{@html rawSvg}
</a>
