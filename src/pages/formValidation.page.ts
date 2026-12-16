import { type Page, type Locator, expect } from "@playwright/test";
import { GenericAction } from "../utils/genericAction";
import type { DataTable } from "playwright-bdd";

export class FormValidation {
  readonly page: Page;
  readonly genericAction: GenericAction;
  readonly formfield_age: Locator;
  readonly validationStatusField: Locator;
  readonly usernameFieldError: Locator;
  readonly rule_atLeastCharCheck: Locator;
  readonly rule_numberCheck: Locator;
  readonly rule_uppercaseCheck: Locator;
  readonly resultStatus: Locator;

  constructor(page: Page) {
    this.page = page;
    this.genericAction = new GenericAction(this.page);
    this.formfield_age = this.page.getByRole("spinbutton", { name: "Age" });
    this.validationStatusField = this.page.getByTestId("validation-result");
    this.usernameFieldError = this.page.locator("#signup-username-hint");
    this.rule_atLeastCharCheck = this.page
      .getByRole("listitem")
      .filter({ hasText: "At least 8 characters" });
    this.rule_uppercaseCheck = this.page
      .getByRole("listitem")
      .filter({ hasText: "An uppercase letter" });
    this.rule_numberCheck = this.page
      .getByRole("listitem")
      .filter({ hasText: "A number" });
    this.resultStatus = this.page.getByRole("status");
  }

  async navigateToUrl(url: string) {
    await this.page.goto("/" + url);
  }

  async enterAge(age: string) {
    await this.genericAction.elementStateValidation(
      this.formfield_age,
      "visible",
    );
    await this.formfield_age.fill(age);
  }

  async validateRegistrationStatusMessage(textToMatch: string) {
    await this.genericAction.elementStateValidation(
      this.validationStatusField,
      "visible",
    );
    await this.genericAction.validateTextOnScreenByLocator(
      this.validationStatusField,
      textToMatch,
    );
  }

  async validateRegistrationErrorFieldMessage(errorMessages: string) {
    const errorAlert = this.page.getByRole("alert").getByText(errorMessages);
    await this.genericAction.elementStateValidation(errorAlert, "visible");
  }

  async validateButtonVisibilityByState(buttonName: string, state: string) {
    const buttonLocator = this.page.getByRole("button", {
      name: buttonName,
      exact: true,
    });
    await this.genericAction.elementStateValidation(buttonLocator, state);
  }

  async validateSignupStatusMessage(message: string) {
    const fetchMessage = await this.resultStatus.textContent();
    if (fetchMessage === undefined || fetchMessage === null) {
      throw new Error(`${fetchMessage} -- values are either undefined or null`);
    }
    await this.genericAction.validateTextOnScreen(fetchMessage);
  }

  async usernameFieldValidation(errorMessages: string, dataTable: DataTable) {
    for (let row of dataTable.hashes()) {
      let invalidUser = row.invalidUsername;
      await this.genericAction.enterValueByLable(invalidUser, "Username");
      await this.genericAction.performKeyboardAction("Tab");
      await this.genericAction.validateTextOnScreenByLocator(
        this.usernameFieldError,
        errorMessages,
      );
    }
  }

  async passwordFieldValidation(dataTable: DataTable) {
    await this.page
      .getByLabel("Password", { exact: true })
      .scrollIntoViewIfNeeded();

    for (let row of dataTable.hashes()) {
      let invalidPassword = await this.genericAction.validateStringInput(
        row.invalidPassword,
      );
      let rule1_charCheck = await this.genericAction.validateStringInput(
        row.Rule1_AtLeastCharacters,
      );
      let rule2_numCheck = await this.genericAction.validateStringInput(
        row.Rule2_AtleastNumber,
      );
      let rule3_caseCheck = await this.genericAction.validateStringInput(
        row.Rule3_UpperCase,
      );

      await this.genericAction.enterValueByLable(invalidPassword, "Password");
      await this.genericAction.performKeyboardAction("Tab");

      await expect(
        this.rule_atLeastCharCheck.getByText(rule1_charCheck),
      ).toBeVisible();

      await expect(
        this.rule_numberCheck.getByText(rule2_numCheck),
      ).toBeVisible();

      await expect(
        this.rule_uppercaseCheck.getByText(rule3_caseCheck),
      ).toBeVisible();
    }
  }
}
