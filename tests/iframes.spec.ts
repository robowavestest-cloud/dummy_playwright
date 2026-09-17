import {test} from "@playwright/test"
//total no of frames
test("total no of frames", async ({page}) => {
    await page.goto('https://ui.vision/demo/webtest/frames/')
    let totalframes = await page.frames()
    console.log(totalframes.length);
})

//getting title of all the iframes
test("getting title of all the iframes", async ({page}) => {
    await page.goto('https://ui.vision/demo/webtest/frames/')
    let totalframes = await page.frames()
    for (let frame of totalframes){
        console.log(await frame.title());
        await page.waitForTimeout(3000)
    }
})

//framelocator
test.beforeEach('frame locator', async ({page}) => {
    await page.goto('https://ui.vision/demo/webtest/frames/')
    await page.waitForTimeout(3000)
    let frame1 =  await page.frameLocator('frame[src="frame_1.html"]')
    await frame1.locator('input[name="mytext1"]').fill("shinchan")
    await page.waitForTimeout(3000)
//frame()
    let frame2 = await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_2'})
    await frame2?.locator('input[name="mytext2"]').fill('nohara')
    await page.waitForTimeout(3000)
})