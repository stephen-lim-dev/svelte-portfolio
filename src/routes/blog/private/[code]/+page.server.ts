import { supabase } from '$lib/deployment/supabaseClient.js';
import { error as svelteError } from '@sveltejs/kit';

export async function load({ params }) {
    const { data, error } = await supabase.from('blog_content').select(`
        created_at, 
        slug, 
        blog_title,
        blog_short_desc,
        blog_content,
        categories,
        blog_author,
        preview_image
    `).eq('private_code', params.code).single();

    if (error) {
        console.log('Error loading blog entry: ', error);
        throw svelteError(404, 'Blog not found');
    }

    console.log(data);

    return {
        post: data ?? [],
    }


    // return {
    //     slugData: params.id
    // }
}