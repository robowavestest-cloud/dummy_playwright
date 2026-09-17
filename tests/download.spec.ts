import {test} from "@playwright/test"
import path from "node:path"
//downloading small size file
test("downloading small size file", async ({page}) => {
    await page.goto('https://demoapps.qspiders.com/ui/download?sublist=0')
    await page.waitForTimeout(2000)
    await page.getByPlaceholder('Enter text here').fill("welcome to playwright session")
    await page.waitForTimeout(2000)
    await page.locator('button[id="downloadButton"]').click()
    await page.waitForTimeout(5000)
})
//downloaing through promise.all()
test("downloaing through promise.all()", async ({page}) => {
    await page.goto('https://demoapps.qspiders.com/ui/download?sublist=0')
    await page.waitForTimeout(2000)
    await page.getByPlaceholder('Enter text here').fill("welcome to playwright session")
    let [downloadAll] = await Promise.all([
        page.waitForEvent('download'),
        page.locator('button[id="downloadButton"]').click()
    ])
    await page.waitForTimeout(2000)
})

//saving the downloaded file to a particular loc
test("saving the downloaded file to a particular loc", async ({page}) => {
    await page.goto('https://demoapps.qspiders.com/ui/download?sublist=0')
    await page.waitForTimeout(2000)
    await page.getByPlaceholder('Enter text here').fill("welcome to playwright session")
    let [downloadAll] = await Promise.all([
        page.waitForEvent('download'),
        page.locator('button[id="downloadButton"]').click()
    ])
    await page.waitForTimeout(2000)
    //saveAs()
    await downloadAll.saveAs("C:/Users/User/OneDrive/Desktop/ts project_e13/Download/sample.txt")
    await page.waitForTimeout(2000)
})

//downloading file with the suggested filename
test("downloading file with the suggested filename", async ({page}) => {
    await page.goto('https://demoapps.qspiders.com/ui/download?sublist=0')
    await page.waitForTimeout(2000)
    await page.getByPlaceholder('Enter text here').fill("welcome to playwright session")
    let [downloadAll] = await Promise.all([
        page.waitForEvent('download'),
        page.locator('button[id="downloadButton"]').click()
    ])
    await page.waitForTimeout(2000)
    //suggested filename
    let suggname = await downloadAll.suggestedFilename()
    console.log(suggname);
})

//downloading the file with suggested name and to specific path
test("downloading the file with suggested name and to specific path", async ({page}) => {
    await page.goto('https://demoapps.qspiders.com/ui/download?sublist=0')
    await page.waitForTimeout(2000)
    await page.getByPlaceholder('Enter text here').fill("welcome to playwright session")
    let [downloadAll] = await Promise.all([
        page.waitForEvent('download'),
        page.locator('button[id="downloadButton"]').click()
    ])
    await page.waitForTimeout(2000)
    let suggestedfilename = await downloadAll.suggestedFilename()
    let downloadpath = path.join(__dirname,"../Download/"+suggestedfilename)
    await downloadAll.saveAs(downloadpath)
})