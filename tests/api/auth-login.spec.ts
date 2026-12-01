import { expect, test } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';

dotenv.config();

test.describe('Authentication API Tests', () => {
    // ---------------------------------------------------------
    // Configuration
    // ---------------------------------------------------------

    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;

    // ---------------------------------------------------------
    // POST - Successful Login
    // ---------------------------------------------------------

    test('POST - Successful Login @master @sanity @api', async ({ request }) => {
        const usersResponse = await request.get(`${BASE_URL}${Routes.GET_ALL_USERS}`);
        expect(usersResponse.status(), 'The user list should be available to provide valid login data.').toBe(200);

        const users: { username: string; password: string }[] = await usersResponse.json();
        expect(Array.isArray(users), 'The user list response should be an array.').toBe(true);
        expect(users.length, 'At least one user is required for the login test.').toBeGreaterThan(0);

        const credentials = users[0];
        expect(credentials, 'The selected user should include a username.').toHaveProperty('username');
        expect(credentials, 'The selected user should include a password.').toHaveProperty('password');
        expect(typeof credentials.username, 'The username should be a string.').toBe('string');
        expect(typeof credentials.password, 'The password should be a string.').toBe('string');

        const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
            data: credentials,
        });

        expect(response.status(), 'Successful login should return HTTP 201.').toBe(201);

        const responseBody: { token?: unknown } = await response.json();

        expect(responseBody, 'Login response should include a token property.').toHaveProperty('token');
        expect(typeof responseBody.token, 'The login token should be a string.').toBe('string');
        expect(responseBody.token, 'The login token should be a non-empty string.').toMatch(/\S/);
    });
});
