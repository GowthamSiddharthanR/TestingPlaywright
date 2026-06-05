import {test} from '@playwright/test';
//test is inbuild variable 
test('Launching the browser', async ({page}) => { //browser,context,page is inbuild fixture or inbuild function 
    await page.goto('https://www.youtube.com/watch?v=wA-sxu3xkb0')  //await is a keyword 
})

//headed -> ui visible to user 
//headless -> ui not visible