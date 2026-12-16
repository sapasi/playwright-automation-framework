import { type Page, type Locator, expect } from "@playwright/test";
import { GenericAction } from "../utils/genericAction";
import type { DataTable } from "playwright-bdd";

export class CheckboxValidation {
  readonly page: Page;
  readonly genericAction: GenericAction;

  constructor(page: Page) {
    this.page = page;
    this.genericAction = new GenericAction(this.page);
  }

  async performCheckOnCheckbox(checkboxName: string, checkType: string) {
    const elementToCheck = this.page.getByRole("checkbox", {
      name: checkboxName,
      exact: true,
    });
    await this.genericAction.performActionOnCheckbox(elementToCheck, checkType);
  }

  async validateCurrentCheckboxState(dataTable: DataTable) {
    await expect(
      this.page.getByRole("heading", { name: "Current state" }),
    ).toBeVisible();

    for (let row of dataTable.hashes()) {
      let section = await this.genericAction.validateStringInput(row.section);
      let state = await this.genericAction.validateStringInput(row.state);

      let currentState = this.page
        .getByRole("paragraph")
        .filter({ hasText: section })
        .getByRole("strong");

      expect(await currentState.textContent()).toEqual(state.toString());
    }
  }
}
