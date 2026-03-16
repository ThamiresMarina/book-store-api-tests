import { test, expect } from '@playwright/test';
import { createUser, generateToken } from '../services/authServices';
import { getBooks, reserveBook, updateBook, deleteBook } from '../services/bookServices';

test('Fluxo completo da API BookStore', async () => {

    const user = await createUser();

    const token = await generateToken(user.username, user.password);

    const books = await getBooks();

    const firstBook = books.books.find(
        b => b.title === "You Don't Know JS"
    );

    const secondBook = books.books.find(
        b => b.title === "Understanding ECMAScript 6"
    );

    console.log("\nLivro inicial:", firstBook.title);

    await reserveBook(user.userId, token, firstBook.isbn);

    console.log("Livro reservado:", firstBook.title);

    const updated = await updateBook(
        user.userId,
        token,
        firstBook.isbn,
        secondBook.isbn
    );

    console.log("\nReserva atualizada para:", secondBook.title);

    expect(updated.books[0].isbn).toBe(secondBook.isbn);

    const deleted = await deleteBook(user.userId, token, secondBook.isbn);

    expect(deleted.status()).toBe(204);

    console.log("\nLivro removido da coleção:", secondBook.title);

});