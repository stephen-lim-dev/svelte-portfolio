import { supabase } from "$lib/deployment/supabaseClient";

export const prerender = true;
export async function load() {
    const { data, error } = await supabase.from('media').select('*').or('category.eq.Interest,category.eq.Game');

    if (error) {
        console.error('Error loading media: ', error.message);
        return { media: [] };
    }

    return {

        media: data ?? [],
    };
}