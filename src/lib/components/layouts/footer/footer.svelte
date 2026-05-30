<script lang="ts">
	const currentYear = new Date().getFullYear();
</script>

<footer class="mt-auto w-full border-t border-border bg-muted/20 py-8 text-center md:text-left">
	<div class="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 px-4 md:flex-row">
		<div class="space-y-1">
			<p class="text-sm font-medium text-foreground">
				Stephen Lim&copy;{currentYear}
			</p>
			<p class="text-xs text-muted-foreground">Built with SvelteKit & Tailwind v4.</p>
			<p class="text-xs text-muted-foreground">Powered by Vercel & Supabase.</p>
		</div>
		<div class="flex gap-6">
			<a
				href="https://github.com/stephen-lim-dev"
				target="_blank"
				class="text-sm text-muted-foreground transition-colors hover:text-primary"
			>
				GitHub
			</a>
			<a
				href="https://www.linkedin.com/in/stephen-lim-dev/"
				target="_blank"
				class="text-sm text-muted-foreground transition-colors hover:text-primary"
			>
				LinkedIn
			</a>
		</div>
	</div>
</footer>
