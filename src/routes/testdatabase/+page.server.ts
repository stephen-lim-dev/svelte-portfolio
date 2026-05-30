import type { PageServerLoad } from './$types';
import { supabase } from '$lib/deployment/supabaseClient';

type Media = {
    id: number;
    media_name: string;
    media_url: string;
    media_desc: string;
    media_logo: string;
    extra: string;
    category: string;
}

export const load: PageServerLoad = async () => {
    const { data, error } = await supabase.from('media').select('*');

    if (error) {
        console.error('Error loading media.');
        return { media: [] };
    }

    console.log(data);
    return {
        media: data ?? [],
    };

};