import {expect, test} from '@playwright/test'
import logindata from '../../TestData/login.json'
import prodata from '../../TestData/Product.json'
import {login} from '../../pages/login'
import product from '../../pages/product'


test('leads',async ({page}) => {
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill(logindata.username)
    await page.locator('//input[@name="user_password"]').fill(logindata.password)
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Products'}).click()
    await page.locator('//img[@title="Create Product..."]').click()
    await page.locator('//input[@name="productname"]').fill(prodata.productname)
    await page.locator('//input[@name="discontinued"]').check()
    await page.locator('//input[@name="sales_start_date"]').fill(prodata.start_date)
    await page.locator('//select[@name="productcategory"]').selectOption({value:'Software'})
    await page.locator('//input[@name="sales_end_date"]').fill(prodata.end_date)
    await page.locator('//input[@title="Save [Alt+S]"]').first().click()

})


test('productPom',async ({page}) => {
    let signin = new login(page)
    await signin.launch('/')
    await signin.operations(logindata.username,logindata.password)
    let pro = new product(page)
    await pro.operation4(prodata.productname,prodata.start_date,prodata.end_date)
})