import { login } from '../services/authServices';

let token;

export async function getToken() {

    if (!token) {

        const response = await login();
        const body = await response.json();

        token = body.token;
    }

    return token;
}