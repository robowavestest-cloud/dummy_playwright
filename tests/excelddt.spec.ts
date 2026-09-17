import {test} from "@playwright/test"
import excel from "exceljs"
import path from "node:path"
//fetching the object of the file
test("fetching the details",async ({page}) => {
    let book = await new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname, "../DDT/singleddt.xlsx"))
    let sheet = await book.getWorksheet("Sheet1")
    let data = await sheet?.getRow(1).getCell(1)
    console.log(data);
})

//fetch the details
test("fetching the details from excel",async ({page}) => {
    let book = await new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname, "../DDT/singleddt.xlsx"))
    let sheet = await book.getWorksheet("Sheet1")
    //let data = await sheet.getRow(1).getCell(1).value
    let data = await sheet?.getRow(1).getCell(1).toString()
    console.log(data);
})


//fetching multiple data
test.only("fetching multiple data", async ({page}) => {
    let book = await new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname, "../DDT/multipleddt.xlsx"))
    let sheet = await book.getWorksheet("Sheet1")
    for( let cellcount = 1 ; cellcount <=9 ; cellcount++ )
    {
        let data = await sheet?.getRow(1).getCell(cellcount).value
        console.log(data);
    }
})