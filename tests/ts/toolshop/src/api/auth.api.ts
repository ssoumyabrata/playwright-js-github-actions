import { APIRequestContext } from '@playwright/test';
import { env } from '../../config/env';
import { Endpoints } from './endpoints';

export class AuthApi {
    constructor(private readonly request: APIRequestContext) {}

    async login(email: string, password: string): Promise<string> {
        const response = await this.request.post(env.apiUrl + Endpoints.login, {
            data: { email, password },
        });
        if (!response.ok()) throw new Error(`Login failed: ${response.status()}`);

        const body = (await response.json()) as { access_token: string };
        return body.access_token;
    }
}
