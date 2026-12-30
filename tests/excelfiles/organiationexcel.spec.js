import {test} from '@playwright/test'
import excel from 'exceljs'
import logindata from '../TestData/lead.json'


test('Create multiple organisations using Excel', async ({ page }) => {

    test.slow()

    // Login
    await page.goto('http://localhost:8888/')

    await page.locator('//input[@name="user_name"]').fill(logindata.username)
    await page.locator('//input[@name="user_password"]').fill(logindata.password)

    await page.click('//input[@id="submitButton"]')

    // Read Excel file
    let book = new excel.Workbook()

    await book.xlsx.readFile(
        path.join(__dirname, '../../testdata/Organisation.xlsx')
    )

    let sheet = book.getWorksheet('organisations')

    // Convert Excel rows into an array of objects
    let organisations = []

    for (let row = 2; row <= sheet.rowCount; row++) {

        let accountname = sheet.getRow(row).getCell(2).value

        organisations.push({
            accountname
        })
    }

    console.log(organisations)

    // Pass multiple test data
    for (let organisation of org) {

        console.log('Creating organisation:',organisation.accountname )

        await page.getByRole('link', { name: 'Organisations' }).first().click()

        await page.getByRole('img',{name:'Create Organization...'}).click()

        await page.locator('input[@name="accountname"]')
            .fill(organisation.accountname)

        await page.getByRole('button', { name: 'Save' }).first().click()

    }

})