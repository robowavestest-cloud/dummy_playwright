import {test} from "@playwright/test"
import path, { dirname } from "node:path"
//uploading single file from playwright project
test("uploading single file from playwright project", async ({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(2000)
    await page.locator('input[id="singleFileInput"]').setInputFiles('C:/Users/User/OneDrive/Desktop/ts project_e13/Upload file/demo1.txt')
    await page.waitForTimeout(3000)
    await page.getByText("Upload Single File").click()
    await page.waitForTimeout(3000)
})

//uploading multiple file from playwright project
test("uploading multiple file from playwright project", async ({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(2000)
    await page.locator('input[id="multipleFilesInput"]')
    .setInputFiles(["C:/Users/User/OneDrive/Desktop/ts project_e13/Upload file/demo1.txt",
        "C:/Users/User/OneDrive/Desktop/ts project_e13/Upload file/demo2.txt"
    ])
    await page.waitForTimeout(3000)
    await page.getByText("Upload Multiple Files").click()
    await page.waitForTimeout(3000)
})

//print the current directory which have the control
test("print the current directory which have the control", async ({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(2000)
    console.log(__dirname);
})

//traversing the directory
test.only("traversing the directory", async ({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(2000)
    await page.locator('input[id="singleFileInput"]').setInputFiles
    ([path.join(__dirname,"../Upload file/demo1.txt"),
        path.join(__dirname,"../Upload file/demo2.txt")
    ])
    await page.waitForTimeout(3000)
    await page.getByText("Upload Single File").click()
    await page.waitForTimeout(3000)
})