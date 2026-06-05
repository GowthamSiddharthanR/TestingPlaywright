import test from "@playwright/test"


test('ifram ', async({page})=>{
    await page.goto('https://www.globalsqa.com/demo-site/frames-and-windows/#iFrame')

})

test('nested frames', async({page})=>{
    await page.goto('https://www.tutorialpoint.com/selenium/practice/frames.php')
})