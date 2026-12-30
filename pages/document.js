export class Document{
    #document
    #createdocument
    #notes_title
    #folderid
    #assigntype
    #save
    constructor(page){
        this.page = page
        this.#document =  page.getByRole('link',{name:'Documents'})
        this.#createdocument =  page.locator('//img[@title="Create Document..."]')
        this.#notes_title =  page.locator('//input[@name="notes_title"]')
        this.#folderid = page.locator('//select[@name="folderid"]')
        this.#assigntype = page.locator('//input[@name="assigntype"]').first()
        this.#save = page.locator('//input[@title="Save [Alt+S]"]').first()
    }
    async launch(url){
        await this.page.goto(url)
    }
    async operation2(notes_title){
        await this.#document.click()
        await this.#createdocument.click()
        await this.#notes_title.fill(notes_title)
        await this.#folderid.click()
        await this.#assigntype.check()
        await this.#save.click()
    }
}