<script lang="ts">
	import { PUBLIC_PORTFOLIO_OWNER_NAME } from '$env/static/public';
	const currentYear = new Date().getFullYear();
</script>

<footer class="mt-auto w-full border-t border-border bg-muted/20 py-8 text-center md:text-left">
	<div class="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 px-4 md:flex-row">
		<div class="space-y-1">
			<p class="text-sm font-medium text-foreground">
				{PUBLIC_PORTFOLIO_OWNER_NAME}&copy;{currentYear}
			</p>
			<p class="text-xs text-muted-foreground">Built with SvelteKit & Tailwind v4.</p>
			<p class="text-xs text-muted-foreground">Powered by Laravel API.</p>
		</div>
		<div class="flex gap-6">
			<a
				href="https://github.com"
				target="_blank"
				class="text-sm text-muted-foreground transition-colors hover:text-primary"
			>
				GitHub
			</a>
			<a
				href="https://linkedin.com"
				target="_blank"
				class="text-sm text-muted-foreground transition-colors hover:text-primary"
			>
				LinkedIn
			</a>
		</div>
	</div>
</footer>
