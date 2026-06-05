import test from "@playwright/test";

test('Handling js alert', async({page})=>{
    await page.goto('http');
    page.on('dialog', async(dialog)=>{
            dialog.accept();
            dialog.type();
    })
    await page.locator('#alertButton').click();
})