
import { fail } from '@sveltejs/kit';
import type { RequestHandler } from './$types.js';
import { json } from '@sveltejs/kit';
import { supabase } from '$lib/deployment/supabaseClient';

export const POST: RequestHandler = async ({ request }) => {
    const formData = await request.formData();
    const message = formData.get('message');
    const identifier = formData.get('identifier');
    const gotcha = formData.get('email');

    console.log(formData.getAll);

    if (gotcha) {
        return json({ success: true, gotEm: true });
    }

    try {
        const { error: dbError, status } = await supabase.from('messages').insert([{
            'message': message,
            'identifier': identifier
        }]);

        if (dbError) {
            console.error('Supabase DB Error: ', dbError.message);
            return json({ error: 'Database rejected the submission' }, { status: 400 });
        }

        if (status === 201) {
            return json({ success: true, gotEm: false }, { status: 201 });
        }

    } catch (networkError) {
        console.error('Critical Network Failure: ', networkError);
        return json({ error: 'Internal Server Error' }, { status: 500 });
    }

    return json({ error: 'Unknown Error' }, { status: 400 });
};