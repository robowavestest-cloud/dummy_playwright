import {test} from "@playwright/test"
//auto handling
test("auto handling", async ({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(3000)
    await page.locator('button[id="alertBtn"]').click()   //simple alert
    await page.waitForTimeout(3000)
    await page.locator('button[id="confirmBtn"]').click()  //conformation alert
    await page.waitForTimeout(3000) 
    await page.locator('button[id="promptBtn"]').click()    //prompt dialog
    await page.waitForTimeout(3000)
})

//dialog handling using page.on()
test('dialog handling using page.on', async ({page}) => {
    page.on("dialog", async (dialog) => {
        await dialog.accept()
    })
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(3000)
    await page.locator('button[id="alertBtn"]').click()   //simple alert
    await page.waitForTimeout(3000)
    await page.locator('button[id="confirmBtn"]').click()   //conformation alert
    await page.waitForTimeout(3000) 
    //prompt dialog cannot be handled 
    await page.locator('button[id="promptBtn"]').click()     //prompt dialog
    await page.waitForTimeout(3000)
})

//handling prompt dialog
test("handling prompt dialog", async ({page}) => {
    page.on('dialog', async (dialog) => {
        if (dialog.type() === "alert")
        {
            await dialog.accept()
        }
        else if(dialog.type()=== "confirm")
        {
            await dialog.dismiss()
        }
        else if (dialog.type() === "prompt")
        {
            await dialog.accept("barbie")
        }
    })
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(3000)
    await page.locator('button[id="alertBtn"]').click()   //simple alert
    await page.waitForTimeout(3000)
    await page.locator('button[id="confirmBtn"]').click()   //conformation alert
    await page.waitForTimeout(3000) 
    await page.locator('button[id="promptBtn"]').click()     //prompt dialog
    await page.waitForTimeout(3000)
})

//using page.once
test.only("handling prompt using page.once", async ({page}) => {
    page.once('dialog', async (dialog) => {
        if (dialog.type() === "alert")
        {
            await dialog.accept()
        }
        else if(dialog.type()=== "confirm")
        {
            await dialog.dismiss()
        }
        else if (dialog.type() === "prompt")
        {
            await dialog.accept("barbie")
        }
    })
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(3000)
    await page.locator('button[id="alertBtn"]').click()   //simple alert
    await page.waitForTimeout(3000)
    await page.locator('button[id="confirmBtn"]').click()   //conformation alert
    await page.waitForTimeout(3000) 
    await page.locator('button[id="promptBtn"]').click()     //prompt dialog
    await page.waitForTimeout(3000)
})