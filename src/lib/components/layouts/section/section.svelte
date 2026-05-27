<script lang="ts">
	let { children, class: className = '', ...rest } = $props();
</script>

<section
	class="my-4 flex min-w-3/4 flex-col justify-evenly gap-6 p-0 text-center md:p-4 md:text-left {className}"
	{...rest}
>
	{@render children?.()}
</section>
