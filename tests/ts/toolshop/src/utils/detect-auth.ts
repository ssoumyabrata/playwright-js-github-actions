// src/utils/detect-auth.ts
import { Page } from '@playwright/test';

export async function detectAuthStorage(page: Page, body: Record<string, unknown>) {
    // collect everything the browser stored, labelled by location
    const places: Record<string, string> = await page.evaluate(() => {
        const found: Record<string, string> = {};
        for (const [key, value] of Object.entries(localStorage))
            found[`localStorage: ${key}`] = String(value);
        for (const [key, value] of Object.entries(sessionStorage))
            found[`sessionStorage: ${key}`] = String(value);
        return found;
    });
    for (const cookie of await page.context().cookies()) {
        places[`cookie: ${cookie.name}`] = cookie.value;
    }

    // which response field appears in which place?
    const matches: string[] = [];
    for (const [field, token] of Object.entries(body)) {
        if (typeof token !== 'string' || token.length < 3) continue; // skip numbers etc.
        for (const [place, value] of Object.entries(places)) {
            if (value.includes(token)) matches.push(`response "${field}" -> ${place}`);
        }
    }
    return matches;
}
