export class organisation{
    #organisations
    #images
    #accountname
    #industry
    #emailoptout
    #assigntype
    #save
    constructor(page){
        this.page = page
        this.#organisations = page.getByRole('link',{name:'Organizations'})
        this.#images = page.locator('//img[@src="themes/softed/images/btnL3Add.gif"]')
        this.#accountname = page.locator('//input[@name="accountname"]')
        this.#industry =  page.locator('//select[@name="industry"]')
        this.#emailoptout = page.locator('//input[@name="emailoptout"]')
        this.#assigntype = page.locator('//input[@name="assigntype"]').first()
        this.#save =  page.locator('//input[@title="Save [Alt+S]"]').first()
    }
    async launch(url){
        await this.page.goto(url)
    }
    async actions(accountname){
        await this.#organisations.click()
        await this.#images.click()
        await this.#accountname.fill(accountname)
        await this.#industry.click()
        await this.#emailoptout.check()
        await this.#assigntype.check()
        await this.#save.click()
    }
}