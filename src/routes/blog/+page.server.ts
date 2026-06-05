import type { PageServerLoad } from './$types';
import { supabase } from '$lib/deployment/supabaseClient';

export const load = (async () => {
    const tagsPromise = supabase.from('unique_tags').select('tags');
    const previewPromise = supabase.from('blog_content').select('slug, blog_title, blog_short_desc, categories, preview_image').is('private_code', null);

    const [tagsResponse, previewResponse] = await Promise.all([
        tagsPromise, previewPromise
    ]);

    if (tagsResponse.error) {
        console.error('Error loading media: ', tagsResponse.error.message);
        return { tags: [] };
    }

    if (previewResponse.error) {
        console.error('Error loading media: ', previewResponse.error.message);
        return { previews: [] };
    }

    return {
        tags: tagsResponse.data ?? [],
        previews: previewResponse.data ?? []
    };

}) satisfies PageServerLoad;