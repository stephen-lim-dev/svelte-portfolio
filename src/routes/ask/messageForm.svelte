<script lang="ts">
	import * as Form from '$lib/components/ui/form';
	import * as Alert from '$lib/components/ui/alert';
	import Textarea from '$lib/components/ui/textarea/textarea.svelte';
	import Input from '$lib/components/ui/input/input.svelte';
	import { formSchema, type FormSchema } from './schema';
	import { type SuperValidated, type Infer, superForm } from 'sveltekit-superforms';
	import { zod4Client } from 'sveltekit-superforms/adapters';
	import Terminal from '@lucide/svelte/icons/terminal';
	import { Turnstile } from 'svelte-turnstile';
	import { PUBLIC_TURNSTILE_SITE_KEY } from '$env/static/public';

	import Section from '$lib/components/layouts/section/section.svelte';
	import Separator from '$lib/components/ui/separator/separator.svelte';

	let { form: initialForm }: { form: SuperValidated<Infer<FormSchema>> } = $props();

	const form = superForm(initialForm, {
		validators: zod4Client(formSchema)
	});

	const { form: formData, message, errors, enhance } = form;

	let charCount = $derived($formData.message.length);

	let showCaptcha = $state(true);

	$effect(() => {
		if ($message) {
			const timer = setTimeout(() => {
				$message = undefined;
			}, 10000);

			return () => clearTimeout(timer);
		}

		if ($message?.status === 'error') {
			showCaptcha = false;
			setTimeout(() => (showCaptcha = true), 0);
		}
	});
</script>

{#if $message?.status === 'success'}
	<Alert.Root class="fixed top-16 w-full md:top-auto md:right-4 md:bottom-4 md:w-1/3">
		<Terminal class="h-4 w-4" />
		<Alert.Title>System Notice</Alert.Title>
		<Alert.Description>
			{$message.text}
		</Alert.Description>
	</Alert.Root>
{:else if $message?.status === 'error'}
	<Alert.Root
		variant="destructive"
		class="fixed top-16 w-full md:top-auto md:right-4 md:bottom-4 md:w-1/3"
	>
		<Terminal class="h-4 w-4" />
		<Alert.Title>Action Failed</Alert.Title>
		<Alert.Description>
			{$message.text}
		</Alert.Description>
	</Alert.Root>
{/if}

<Section class="items-center! px-4">
	<h1 class="text-center font-mono text-xl">
		Have any questions, thoughts, tea, or just wanting to check on the site owner?
	</h1>
	<form method="POST" class="flex w-3/4 flex-col" use:enhance id="sendMessage">
		<Form.Field {form} name="message">
			<Form.Control>
				{#snippet children({ props })}
					<Form.Label class="">Message:</Form.Label>
					<Textarea
						{...props}
						bind:value={$formData.message}
						placeholder="Write something to the site owner..."
						class="h-64 rounded-xl! placeholder:text-muted-foreground!"
					></Textarea>
				{/snippet}
			</Form.Control>
			<Form.FieldErrors />
			<div class="flex justify-between">
				<Form.Description class="w-1/2 text-left">
					Write your message on the space above.
				</Form.Description>
				<Form.Description class="text-right">{charCount}/512</Form.Description>
			</div>
		</Form.Field>
		<Separator class="my-2"></Separator>
		<Form.Field {form} name="identifier">
			<Form.Control>
				{#snippet children({ props })}
					<Form.Label>Name / Identifier:</Form.Label>
					<Input
						{...props}
						bind:value={$formData.identifier}
						placeholder="- a , potato, Recruiter Y, Mortenax-Overlord of Blades, John Starrail, etc..."
						class="rounded-xl! placeholder:text-muted-foreground!"
					></Input>
				{/snippet}
			</Form.Control>
			<Form.Description class="text-left">
				Optionally, you can add your name or identifier here.
			</Form.Description>
			<Form.FieldErrors />
		</Form.Field>
		<Separator class="my-2 "></Separator>
		<Form.Button class="ml-auto rounded-xl!">Submit</Form.Button>
		<Separator class="my-2"></Separator>
		{#if showCaptcha}
			<div class="captcha-container">
				<Turnstile siteKey={PUBLIC_TURNSTILE_SITE_KEY} theme="auto" size="flexible" />
			</div>
		{/if}
		<Separator class="my-2"></Separator>
		<Form.Field {form} name="email" class="absolute -left-64">
			<Form.Control>
				{#snippet children({ props })}
					<Input {...props} bind:value={$formData.email}></Input>
				{/snippet}
			</Form.Control>
		</Form.Field>
	</form>
</Section>
