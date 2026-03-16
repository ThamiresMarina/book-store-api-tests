import { request } from '@playwright/test';

const baseURL = 'https://bookstore.toolsqa.com';

export async function getBooks() {

    const apiContext = await request.newContext({ baseURL });

    const response = await apiContext.get('/BookStore/v1/Books');

    return await response.json();
}

export async function reserveBook(userId, token, isbn) {

    const apiContext = await request.newContext({
        baseURL,
        extraHTTPHeaders: {
            Authorization: `Bearer ${token}`
        }
    });

    const response = await apiContext.post('/BookStore/v1/Books', {
        data: {
            userId: userId,
            collectionOfIsbns: [
                {
                    isbn: isbn
                }
            ]
        }
    });

    return await response.json();
}

export async function updateBook(userId, token, currentIsbn, newIsbn) {

    const apiContext = await request.newContext({
        baseURL,
        extraHTTPHeaders: {
            Authorization: `Bearer ${token}`
        }
    });

    const response = await apiContext.put(`/BookStore/v1/Books/${currentIsbn}`, {
        data: {
            userId: userId,
            isbn: newIsbn
        }
    });

    return await response.json();
}

export async function deleteBook(userId, token, isbn) {

    const apiContext = await request.newContext({
        baseURL,
        extraHTTPHeaders: {
            Authorization: `Bearer ${token}`
        }
    });

    const response = await apiContext.delete('/BookStore/v1/Book', {
        data: {
            isbn: isbn,
            userId: userId
        }
    });

    console.log("\nDELETE STATUS:", response.status());

    return response;
}