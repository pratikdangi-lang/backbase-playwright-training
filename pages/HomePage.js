class HomePage {
  constructor(page) {
    this.page = page;
    this.getStartedLink = page.getByRole("link", { name: "Drag and Drop" });
    this.searchButton = page.getByRole("button", { name: "Search" });
  }

  async open() {
    await this.page.goto("/");
  }

  async clickGetStarted() {
    await this.getStartedLink.click();
  }

  async getTitle() {
    return this.page.title();
  }
}

module.exports = { HomePage };
