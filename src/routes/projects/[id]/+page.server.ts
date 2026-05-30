import { supabase } from '$lib/deployment/supabaseClient.js';
import { error as svelteError } from '@sveltejs/kit';

export const prerender = true;

export async function entries() {
    const { data, error } = await supabase.from('projects').select('id');

    if (error) return [];

    return data.map(project => ({
        id: String(project.id)
    }));
}

export async function load({ params }) {
    const { data, error } = await supabase.from('projects').select('*').eq('id', params.id).single();

    if (error) {
        console.log('Error loading projects: ', error);
        throw svelteError(404, 'Project not found');
    }

    return {
        projects: data ?? [],
    }

    // return {
    //     slugData: params.id
    // }
}