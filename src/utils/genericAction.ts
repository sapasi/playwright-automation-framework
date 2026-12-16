import { type Page, type Locator, expect } from "@playwright/test";
import path from "node:path";
import fs from "node:fs";

type Role = Parameters<Page["getByRole"]>[0];

export class GenericAction {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async launchUrl(url: string) {
    await this.page.goto(url);
    await this.page.waitForLoadState("load");
  }

  async elementStateValidation(
    element: Locator,
    state?: string,
  ): Promise<void> {
    const normalizedState = state?.trim().toLowerCase();
    switch (normalizedState) {
      case "visible":
        await expect(element).toBeVisible();
        break;
      case "hidden":
        await expect(element).toBeHidden();
        break;
      case "attached":
        await expect(element).toBeAttached();
        await expect(element).toBeVisible();
        break;
      case "disabled":
        await expect(element).toBeDisabled();
        break;
      case "enabled":
        await expect(element).toBeVisible();
        await expect(element).toBeEnabled();
        break;
      case "editable":
        await expect(element).toBeVisible();
        await expect(element).toBeEditable();
        break;
      default:
        if (!normalizedState) {
          console.log(
            `the provided ${state} is invalid/not matching visible/hideden/attached` +
              `Hence as a default action, header visibility going to be checked`,
          );

          await expect(
            element,
            `Element has been validated as toBeVisible() as default check.`,
          ).toBeVisible();
        } else {
          throw new Error(`Invalid state is provided ${state}`);
        }
    }
  }

  async clickOnElement(
    elementToClick: Locator,
    clickCount: number = 1,
    buttonAction: "left" | "right" | "middle" = "left",
  ): Promise<void> {
    if (!Number.isInteger(clickCount) || clickCount < 1) {
      throw new Error(
        `${clickCount} is not reflecting the correct valid click count... it should be positive or more than 1`,
      );
    }
    await elementToClick.click({
      button: buttonAction,
      clickCount,
    });
  }

  async validateTextOnScreen(
    textToValidate: string,
    exactMatch?: boolean,
  ): Promise<void> {
    const textOnScreen = this.page.getByText(textToValidate, {
      exact: exactMatch ?? true,
    });
    await expect(textOnScreen).toBeVisible();
  }

  async validateTextOnScreenByLocator(
    element: Locator,
    textToMatch: string,
  ): Promise<void> {
    const tagName = await element.evaluate((el) => el.tagName.toLowerCase());

    switch (tagName) {
      case "input":
      case "textarea":
      case "select":
        await expect(element).toHaveValue(textToMatch);
        break;

      default:
        await expect(element).toHaveText(textToMatch);
        break;
    }
  }

  async generateElement(
    role: string,
    elementName: string,
    exactMatch?: boolean,
  ): Promise<Locator> {
    let element: Locator;
    switch (role?.trim().toLowerCase()) {
      case "text":
        element = this.page.getByText(elementName, {
          exact: exactMatch ?? true,
        });
        break;
      case "label":
        element = this.page.getByLabel(elementName, {
          exact: exactMatch ?? true,
        });
        break;
      case "alt":
        element = this.page.getByAltText(elementName, {
          exact: exactMatch ?? true,
        });
        break;
      case "placeholder":
        element = this.page.getByPlaceholder(elementName, {
          exact: exactMatch ?? true,
        });
        break;
      case "title":
        element = this.page.getByTitle(elementName, {
          exact: exactMatch ?? true,
        });
        break;
      default:
        element = this.page.getByRole(role as Role, {
          name: elementName,
          exact: exactMatch ?? true,
        });
    }
    return element;
  }

  async enterValueByPlaceholder(value: string, placeholder: string) {
    const locator = this.page.getByPlaceholder(placeholder);
    await locator.fill(value);
    await expect(locator).toHaveValue(value);
  }

  async enterValueByLocator(locator: Locator, valueToFill: string) {
    await this.elementStateValidation(locator, "visible");
    await locator.fill(valueToFill);
    await expect(locator).toHaveValue(valueToFill);
  }

  async enterValueByLable(value: string, label: string) {
    const locator = this.page.getByLabel(label, { exact: true });
    await locator.fill(value);
    await expect(locator).toHaveValue(value);
  }

  async performActionOnCheckbox(locator: Locator, actionType: string) {
    await this.elementStateValidation(locator, "editable");
    let normalizedAction = actionType?.trim().toLowerCase();
    switch (normalizedAction) {
      case "check":
      case "checked":
        await locator.check();
        await expect(locator).toBeChecked();
        break;

      case "uncheck":
      case "unchecked":
        await locator.uncheck();
        await expect(locator).not.toBeChecked();
        break;

      case "click":
      case "clicked":
        await locator.click();
        await expect(locator).toBeChecked();
        break;

      default:
        if (
          !normalizedAction ||
          normalizedAction === undefined ||
          normalizedAction === null
        ) {
          throw new Error(`${normalizedAction} is not a valid checkbox action`);
        }
        await locator.check();
        await expect(locator).toBeChecked();
    }
  }

  async performKeyboardAction(action: string) {
    await this.page.keyboard.press(action);
  }

  async isValidInput(inputVal: any) {
    const checkType = typeof inputVal;

    switch (checkType) {
      case "number":
        await this.validateNumberInput(inputVal);
        console.log(
          `${inputVal} is ${typeof inputVal} and safe to pass for number operation`,
        );
        break;

      case "string":
        await this.validateStringInput(inputVal);
        console.log(
          `${inputVal} is ${typeof inputVal} and safe to pass for string operation`,
        );
        break;

      default:
        throw new Error(
          `${inputVal} is type of ${typeof inputVal} and not a valid input for current case`,
        );
    }
  }

  async validateNumberInput(inputVal: number): Promise<number> {
    const typeOf = typeof inputVal;
    if (typeOf !== "number" || !Number.isFinite(inputVal)) {
      throw new Error(`${inputVal} is not a number`);
    }
    return inputVal;
  }
  async validateStringInput(inputVal: string): Promise<string> {
    const typeOf = typeof inputVal;
    if (typeOf !== "string" || inputVal.trim().length === 0) {
      throw new Error(`${inputVal} is not a string`);
    }
    return inputVal;
  }

  async selectDropdownOptions(
    dropdown: Locator,
    optionToPick: string,
    selectionType: "value" | "label" = "label",
  ) {
    if (!optionToPick.trim()) {
      throw new Error(`${optionToPick} is not a valid option`);
    }

    switch (selectionType) {
      case "value":
        await dropdown.selectOption(optionToPick);
        break;
      case "label":
        await dropdown.selectOption({ label: optionToPick });
        break;
    }
  }

  async handleFileDownloadEvent(elementForDonwloadAction: Locator) {
    await this.elementStateValidation(elementForDonwloadAction, "visible");
    // await this.page.pause();

    const downloadFileDir = path.resolve(
      process.cwd(),
      "documents",
      "downloadedFilePath",
    );

    let [download] = await Promise.all([
      this.page.waitForEvent("download"),
      this.clickOnElement(elementForDonwloadAction),
    ]);

    const filePath = path.join(downloadFileDir, download.suggestedFilename());

    if (!fs.existsSync(downloadFileDir)) {
      fs.mkdirSync(downloadFileDir, { recursive: true });
    } else if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    await download.saveAs(filePath);

    expect(fs.existsSync(filePath)).toBeTruthy();
  }

  async handleNewsletterOverlay(overlayLocator: Locator) {
    await this.page.addLocatorHandler(overlayLocator, async (locator) => {
      await expect(
        locator.getByRole("heading", { name: "Join our newsletter" }),
      ).toBeVisible();
      await locator.getByRole("button", { name: "No thanks" }).click();
    });
  }

  async handleNativeDialogOverlay(
    overlayLocator: Locator,
    projectName: string,
  ) {
    await this.page.addLocatorHandler(overlayLocator, async (locator) => {
      await expect(
        locator.getByRole("heading", { name: "Rename project" }),
      ).toBeVisible();
      await locator.locator("#project-name-input").fill(projectName);
      await locator.getByRole("button", { name: "Save" }).click();
    });
  }
}
