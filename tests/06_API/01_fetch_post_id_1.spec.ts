import { test, expect } from '@playwright/test';

test("Fetch a post with id 1 @positive", async ( { request } ) => {

    const url = "https://jsonplaceholder.typicode.com/posts/1";
    const response = await request.get(url);

    console.log(`Status code: ${response.status()}`);
    
    // explicitly checking for 200
    expect(response.status()).toBe(200);
});



test("Fetch a non existing  post @negative", async ( { request } ) => {

    const url = "https://jsonplaceholder.typicode.com/posts/101";
    const response = await request.get(url);

    console.log(`Status code: ${response.status()}`);
    expect(response.status()).toBe(404);

});


test("Fetch a post validations @headers @positive", async ( { request } ) => {

    const url = "https://jsonplaceholder.typicode.com/posts/1";
    const response = await request.get(url);

    console.log(`Status code: ${response.status()}`);
    
    // explicitly checking for 200
    // expect(response.status()).toBe(200);

    // generic validation for success
    expect(response.ok()).toBeTruthy();

    // Headers
    const headers = response.headers();
    console.log(headers);
});

test("Fetch a post @json @positive", async ( { request } ) => {

    const url = "https://jsonplaceholder.typicode.com/posts/12";
    const response = await request.get(url);

    console.log(`Status code: ${response.status()}`);
    
    // explicitly checking for 200
    expect(response.status()).toBe(200);

    // json parsing or deserialization
    const responseBody = await response.json(); 

    console.log(responseBody);

    console.log(responseBody.title);
    // hands-on challenge: print values of userId, id, body
    console.log(responseBody.userId);
    console.log(responseBody.id);
    console.log(responseBody.body);

    // validations
    expect(responseBody.id).toBe(12);
    
    // challenges

    // validate userId
    expect(responseBody.userId).toBe(2);

    // validate title contains text odit 
    expect(responseBody.title).toContain("odit");

    // validate that body exists
    expect(responseBody).toHaveProperty('body');
    // or
    expect(responseBody.body).toBeTruthy();
});