import { type Page, type Locator, expect } from "@playwright/test";
import { GenericAction } from "../utils/genericAction";

export class MouseKeyboardEvent {
  readonly page: Page;
  readonly genericAction: GenericAction;
  readonly fullname: Locator;
  readonly emailField: Locator;

  constructor(page: Page) {
    this.page = page;
    this.genericAction = new GenericAction(this.page);
    this.fullname = this.page.getByLabel("Full name", { exact: true });
    this.emailField = this.page.getByLabel("Email", { exact: true });
  }

  async completeTabNavigationUsingKeyboard() {
    await expect(this.fullname).toBeVisible();
    await this.fullname.fill("Albert");
    await this.page.keyboard.press("Tab");
    await this.page.keyboard.insertText("albert@gmail.com");

    const giftWrap = this.page.getByLabel("Gift wrap", { exact: true });
    await expect(giftWrap).not.toBeChecked();

    await this.page.keyboard.press("Tab");
    await this.page.keyboard.press("Space");

    await expect(giftWrap).toBeChecked();

    await this.page.keyboard.press("Tab");

    await this.page.keyboard.press("ArrowDown");

    await this.page.keyboard.press("Tab");

    await this.page.keyboard.press("Enter");

    await expect(this.page.getByRole("status")).toHaveText(
      "Saved: Albert, albert@gmail.com, gift wrap, Express delivery",
    );

    await this.page.keyboard.down("Shift");
    await this.page.keyboard.down("Tab");
    await this.page.keyboard.up("Tab");
    await this.page.keyboard.up("Shift");
    await this.page.keyboard.press("ArrowUp");
    await this.page.keyboard.press("Shift+Tab");

    // await this.page.keyboard.up("Shift");
    await this.page.keyboard.press("Space");
    await this.page.keyboard.press("Tab");
    await this.page.keyboard.press("Tab");
    await this.page.keyboard.press("Enter");

    await expect(this.page.getByRole("status")).toHaveText(
      "Saved: Albert, albert@gmail.com, no gift wrap, Standard delivery",
    );
  }
}
