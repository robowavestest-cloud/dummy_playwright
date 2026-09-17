import {test} from "@playwright/test"
import fs from "fs"

import demodata from "../DDT/demo.json"
test("Fetching data from json file", async () => {
    let datafile = fs.readFileSync("C:/Users/User/OneDrive/Desktop/ts project_e13/DDT/demo.json")
    let data = JSON.parse(datafile)
    console.log(data.name);
    console.log(data.age);

    //imported 
    let demo_name = demodata.name
    let demo_age = demodata.age
    console.log(demo_name);
    console.log(demo_age);
})


//iteration over an json file
test("iteration over an json file", async () => {
    let datafile1 = fs.readFileSync("C:/Users/User/OneDrive/Desktop/ts project_e13/DDT/iteration.json")
    let data1 = JSON.parse(datafile1)
    data1.forEach(Element =>{
        console.log(Element.greet);
        console.log(Element.display);
        
        
    })
})

import itrdata from "../DDT/iteration.json"
//importing json file
test.only("importing json file", async () => {
    for (let data of itrdata)
{
    console.log(data.greet);
    console.log(data.display);
}
})