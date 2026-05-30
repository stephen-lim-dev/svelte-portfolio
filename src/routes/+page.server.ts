import { supabase } from "$lib/deployment/supabaseClient";

export const prerender = false;
export async function load() {
    const mediaPromise = supabase.from('media').select('*').eq('category', 'Technology');
    const projectsPromise = supabase.from('projects').select('*');

    const [mediaResponse, projectsResponse] = await Promise.all([
        mediaPromise, projectsPromise
    ]);

    if (mediaResponse.error) {
        console.error('Error loading media: ', mediaResponse.error.message);
        return { media: [] };
    }

    if (projectsResponse.error) {
        console.error('Error loading media: ', projectsResponse.error.message);
        return { projects: [] };
    }

    return {
        media: mediaResponse.data ?? [],
        projects: projectsResponse.data ?? [],
    };
}
