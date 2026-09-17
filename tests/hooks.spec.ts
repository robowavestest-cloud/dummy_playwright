import { test } from "@playwright/test";

//==Before all==
test.beforeAll(async () => {
    console.log("Before all - Demo webshop started");
});

//==Before each==
test.beforeEach(async ({ page }) => {
    await page.goto("https://demowebshop.tricentis.com/");

    const search = page.locator('input[id="small-searchterms"]');

    if (await search.count() > 0) {
        console.log("The element is present on the page.");
        await search.click();
    } else {
        console.log("The element is NOT present on the page.");
    }
});

//==After all==
test.afterAll(async () => {
    console.log("All tests are executed");
});

//==Base test==
test.only("sample test1", async ({ page }) => {
    console.log("Test 1 running ");
});

test("sample test2", async ({ page }) => {
    console.log("Test 2 running ");
});