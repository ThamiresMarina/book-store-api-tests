import { request } from '@playwright/test';
import user from '../fixtures/user.json';

const baseURL = 'https://bookstore.toolsqa.com';

export async function createUser() {

    const username = "qa_user_" + Date.now();

    const apiContext = await request.newContext({ baseURL });

    const response = await apiContext.post('/Account/v1/User', {
        data: {
            userName: username,
            password: user.password
        }
    });

    const body = await response.json();

    return {
        userId: body.userID,
        username: username,
        password: user.password
    };
}

export async function generateToken(username, password) {

    const apiContext = await request.newContext({ baseURL });

    const response = await apiContext.post('/Account/v1/GenerateToken', {
        data: {
            userName: username,
            password: password
        }
    });

    const body = await response.json();

    return body.token;
}