import { test, expect, Locator } from '@playwright/test';
test('checkboxes', async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/")
    // 1)select specific checkbox(sunday)and perform assert
    //const checkboxes:Locator= page.getByLabel('Sunday')
    //await checkboxes.check()
    //await expect(checkboxes).toBeChecked()
    //2)select all checkboxes and perofrm assert:
    const days: string[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    const allCheckboxes: Locator[] = days.map(index => page.getByLabel(index))
    expect(allCheckboxes.length).toBe(7)
    //3)select all checkboxes and perofrm assert:
    for (const check of allCheckboxes) {
        await check.check()
        await expect(check).toBeChecked()
    }
    await page.waitForTimeout(3000)

})