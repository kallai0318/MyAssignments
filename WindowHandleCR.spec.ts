// ClassRoom:
// load url: https://www.leafground.com/window.xhtml
// click on Open button
// Handle window(create promise, do the action , resolve)
// Enter Mail id

import test from '@playwright/test'
test.only("Handle single window",async({page,context})=>{
await page.goto("https://www.leafground.com/window.xhtml")
//event listener -> promise
const windowPage = context.waitForEvent('page')
//do the action
await page.click("//span[text()='Open']")
//resolve the promise
const childwindow=await windowPage
//loc element in child window
await childwindow.locator("#email").fill("kalai0318@gmail.com")



})