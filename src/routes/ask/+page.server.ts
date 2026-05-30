import type { PageServerLoad, Actions } from './$types';
import { TURNSTILE_SECRET_KEY } from '$env/static/private';
import { fail } from '@sveltejs/kit';
import { superValidate, message } from 'sveltekit-superforms';
import { formSchema } from './schema';
import { zod4 } from "sveltekit-superforms/adapters";
import { supabase } from '$lib/deployment/supabaseClient';

export const load: PageServerLoad = async () => {
    return {
        form: await superValidate(zod4(formSchema)),
    };
};


export const actions: Actions = {
    default: async (event) => {
        const rawFormData = await event.request.formData();
        const token = rawFormData.get('cf-turnstile-response')?.toString();

        const form = await superValidate(rawFormData, zod4(formSchema));
        if (!form.valid) {
            console.log("Zod Validation Failed:", form.errors);
            return fail(400, message(form, { status: 'error', text: 'Validation failed.' }));
        }

        if (!token) {
            return fail(400, message(form, { status: 'error', message: "Security token missing." }));
        }

        const verifyResponse = await fetch(
            'https://challenges.cloudflare.com/turnstile/v0/siteverify',
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: new URLSearchParams({
                    secret: TURNSTILE_SECRET_KEY,
                    response: token,
                })
            }
        )

        const outcome = await verifyResponse.json();
        if (!outcome.success) {
            return fail(400, message(form, { status: 'error', message: "Security check failed." }));
        }

        if (rawFormData.get('email')) {
            return message(form, { status: 'success', text: 'Your feedback was sent!' });
        }

        try {
            const { error: dbError, status } = await supabase.from('messages').insert([{
                'message': form.data.message,
                'identifier': form.data.identifier
            }]);

            if (dbError) {
                console.error('Supabase DB Error: ', dbError.message);
                return fail(400, message(form, { status: 'error', text: 'Database rejected the message.' }));
            }

            if (status === 201) {
                return message(form, { status: 'success', text: 'Your feedback was sent!' });
            }

        } catch (networkError) {
            return fail(500, message(form, { status: 'error', text: 'Internal server error.' }));
        }
    },
};