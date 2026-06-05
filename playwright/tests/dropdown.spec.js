import {test} from '@playwright/test';

// test('Dropdown' async({page})=> {
//     await page.goto('')
// })


//dynamic dropdown 
test('Dropdown 2',async({page})=>{
    await page.goto('https://demoqa.com/select-menu');
    await page.click('#react-select-2-input');
    await page.click('text=Group 1, option 1');
    await page.waitForTimeout(4000);
})