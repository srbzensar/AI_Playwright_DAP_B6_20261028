import { test, expect } from '@playwright/test';

test('Fetch all posts for userId 2', async ({ request }) => {

    const url = 'https://jsonplaceholder.typicode.com/posts?userId=2';

    // Step 1: Send GET Request
    const response = await request.get(url);

    // Step 2: Validate Status Code
    expect(response.status()).toBe(200);

    // Step 3: Validate Header
    expect(
        response.headers()['content-type']
    ).toContain('application/json');

    // Step 4: Convert Response to JSON
    const responseBody = await response.json();

    console.log(responseBody);

    // Step 5: Validate Length
    expect(responseBody.length).toBe(10);

    // Step 6: Validate userId for all posts
    for (const post of responseBody) {

        expect(post.userId).toBe(2);

    }

    // Step 7: Validate Data Types and Properties
    for (const post of responseBody) {

        // id should be number
        expect(typeof post.id).toBe('number');

        // title should be string
        expect(typeof post.title).toBe('string');

        // body property should exist
        expect(post).toHaveProperty('body');

    }

    expect(responseBody[1].id).toBe(12);
});


test('@query params: Fetch all posts for userId 2', async ({ request }) => {

    const url = 'https://jsonplaceholder.typicode.com/posts';
    const queryParams = {userId: 2};

    // Step 1: Send GET Request
    const response = await request.get(url, {
        params: queryParams
    });

    // Step 2: Validate Status Code
    expect(response.status()).toBe(200);

    // Step 3: Validate Header
    expect(
        response.headers()['content-type']
    ).toContain('application/json');

    // Step 4: Convert Response to JSON
    const responseBody = await response.json();

    console.log(responseBody);

    // Step 5: Validate Length
    expect(responseBody.length).toBe(10);

    // Step 6: Validate userId for all posts
    for (const post of responseBody) {

        expect(post.userId).toBe(2);

    }

    // Step 7: Validate Data Types and Properties
    for (const post of responseBody) {

        // id should be number
        expect(typeof post.id).toBe('number');

        // title should be string
        expect(typeof post.title).toBe('string');

        // body property should exist
        expect(post).toHaveProperty('body');

    }

    expect(responseBody[1].id).toBe(12);
});