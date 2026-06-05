import { supabase } from '$lib/deployment/supabaseClient.js';
import type { EntryGenerator } from './$types.js';
import { error as svelteError } from '@sveltejs/kit';

export const prerender = true;

export async function entries() {
    const { data, error } = await supabase.from('blog_content').select('slug');

    if (error) return [];

    return data.map(project => ({
        slug: String(project.slug)
    }));
}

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
    `).eq('slug', params.slug).single();

    if (error) {
        console.log('Error loading blog entry: ', error);
        throw svelteError(404, 'Blog not found');
    }

    return {
        post: data ?? [],
    }

    // return {
    //     slugData: params.id
    // }
}