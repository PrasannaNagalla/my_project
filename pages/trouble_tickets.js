export class Trobule_tickets{
    #troubletickets
    #createticket
    #ticket_title
    #assigntype
    #ticketpriorities
    #ticketcategories
    #save
    constructor(page){
        this.page = page
        this.#troubletickets = page.getByRole('link',{name:'Trouble Tickets'})
        this.#createticket = page.getByRole('img',{name:'Create Ticket...'})
        this.#ticket_title =  page.locator('//textarea[@name="ticket_title"]')
        this.#assigntype = page.locator('//input[@name="assigntype"]').first()
        this.#ticketpriorities = page.locator('//select[@name="ticketpriorities"]')
        this.#ticketcategories =  page.locator('//select[@name="ticketcategories"]')
        this.#save =  page.locator('//input[@title="Save [Alt+S]"]').first()

    }
    async launch(url){
        await this.page.goto(url)
    }
    async operation5(ticket_title){
        await this.#troubletickets.click()
        await this.#createticket.click()
        await this.#ticket_title.fill(ticket_title)
        await this.#assigntype.click()
        await this.#ticketpriorities.click()
        await this.#ticketcategories.click()
        await this.#save.click()
    }
}