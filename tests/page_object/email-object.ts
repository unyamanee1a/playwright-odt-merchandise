import { Locator,Page } from "@playwright/test"

export class EmailWeb{
    readonly page: Page
    readonly customerName: Locator
    readonly emailTitle: Locator

    constructor(page: Page) {
        this.page = page
        this.customerName = this.page.getByText("To: email@mailinator.com").first()
        this.emailTitle = this.page.getByText("Hi Anyamanee Pengtong,")
        
    }
}