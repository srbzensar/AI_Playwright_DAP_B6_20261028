import { test, expect } from '@playwright/test';

test("Fetch a post using query param @param", async ( { request } ) => {

    const url = "https://jsonplaceholder.typicode.com/posts?id=12";
    const response = await request.get(url);

    expect(response.status()).toBe(200);

    const responseBody = await response.json(); 

    console.log(responseBody);

    // validations
    expect(responseBody[0].id).toBe(12);
    
    // // challenges

    // validate userId
    expect(responseBody[0].userId).toBe(2);

    // validate title contains text odit 
    expect(responseBody[0].title).toContain("odit");

    // validate that body exists
    expect(responseBody[0]).toHaveProperty('body');

    // Validate Records Exist in array
    expect(responseBody.length).toBeGreaterThan(0);
    expect(responseBody.length).toBe(1);
    
    
});