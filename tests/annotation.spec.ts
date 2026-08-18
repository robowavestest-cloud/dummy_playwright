import {test} from "@playwright/test"
//test.describe()
test.describe("smoke suite", ()=>{
    test("test 1", ()=>{
    console.log("smoke scenarion 1");
})
test("test 2", ()=>{
    console.log("smoke scenario 2");
})
test("test 3", ()=>{
    console.log("smoke scenario 3");
})
})

//test.fixme
test("test 5", ()=>{
    console.log("test 5");
})
//test.slow() conditional annotation
test("test 6", async({browserName,page})=>{
    if(browserName==="chromium")
        {
            test.slow()
        } 
        console.log("test 6");      
}) //30sec * 3= 90 sec