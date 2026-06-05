import {chromium, test} from '@playwright/test';


test('table', async({page})=>{
    await page.goto('https://demoqa.com/webtables')
    const rows = await page.locator('table tbody tr')
    console.log(await rows.count())
    for(let i=0; i<await rows.count(); i++){
        const colms = await rows.nth(i).locator('td');
        // console.log(await colms.count())
        for(let j=0; j<await colms.count();j++){
            const text = await colms.nth(j).textContent();
            console.log(text);
            // if(j==2){
            //      const text = await colms.nth(j).textContent();
            // console.log(text);
            // }
        }
    }
})