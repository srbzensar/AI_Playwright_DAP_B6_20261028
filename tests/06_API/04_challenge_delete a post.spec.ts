import { test, expect } from '@playwright/test';

test("delete a post with id 12 @delete", async ( { request } ) => {

    const url = "https://jsonplaceholder.typicode.com/posts/12";
    const response = await request.get(url);

    console.log(`Status code: ${response.status()}`);
    
    // explicitly checking for 200
    expect(response.status()).toBe(200);

    // Validate response body is empty (JSONPlaceholder returns empty object)
    const jsonData = await response.json();
    expect(Object.keys(jsonData).length).toBe(0);
    // or
    expect(jsonData).toEqual({});
});
