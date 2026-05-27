import type { PageLoad } from "./$types";

export const load: PageLoad = async ({ fetch }) => {
    const response = await fetch('/technobladeQuotes.txt');
    const rawText = await response.text();
    const linesArray = rawText.split('\n');

    return {
        items: linesArray
    }
} 