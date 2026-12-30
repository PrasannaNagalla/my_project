export class contact{
    #contacts
    #createcontact
    #salutationtype
    #firstname
    #lastname
    constructor(page){
        this.page = page
        this.#contacts = page.getByRole('link',{name:'Contacts'})
        this.#createcontact = page.getByRole('img',{name:'Create Contact...'})
        this.#salutationtype = page.locator('//select[@name="salutationtype"]')
        this.#firstname = page.locator('//input[@name="firstname"]')
        this.#lastname =  page.locator('//input[@name="lastname"]')
    }
    async launch(url){
        await this.page.goto(url)
    }
    async operation1(firstname,lastname){
        await this.#contacts.click()
        await this.#createcontact.click()
        await this.#salutationtype.click()
        await this.#firstname.fill(firstname)
        await this.#lastname.fill(lastname)
    }
}