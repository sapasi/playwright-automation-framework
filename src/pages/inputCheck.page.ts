import { type Page, type Locator, expect } from "@playwright/test";
import { GenericAction } from "../utils/genericAction";
import type { DataTable } from "playwright-bdd";

type Role = Parameters<Page["getByRole"]>[0];

export class InputChecks {
  readonly page: Page;
  readonly genericAction: GenericAction;

  constructor(page: Page) {
    this.page = page;
    this.genericAction = new GenericAction(this.page);
  }

  async enterValueInNumberField(num: string) {
    const locator = this.page.getByTestId("number-input");
    await locator.fill(num);
    const data = await locator.getAttribute("value");
    await expect(locator).toHaveValue(data);
  }

  async enterValueInDateField(date: string) {
    date = date.replaceAll("-", "");
    const locator = this.page.getByTestId("date-input");
    await locator.pressSequentially(date, { delay: 10 });
  }

  async validateResultStatus(statusToMatch: string) {
    await this.page.getByTestId("username-result").scrollIntoViewIfNeeded();
    const status = await this.page.getByTestId("username-result").textContent();
    expect(status).toEqual(statusToMatch);
  }

  async setRange(num: number): Promise<void> {
    let inputRange = this.page.getByTestId("range-input");

    let min = Number(await inputRange.getAttribute("min"));
    let max = Number(await inputRange.getAttribute("max"));
    let step = Number(await inputRange.getAttribute("step"));

    if (!(
      Number.isFinite(min) ||
      Number.isFinite(max) ||
      Number.isFinite(step)
    )) {
      throw new Error(
        `Either of number are invalid: please check- min:${min} | max:${max} | step:${step}`,
      );
    }

    if (min > max || num < min || num > max) {
      throw new Error(
        `Either of number are not matching precondition: please check- min:${min} | max:${max} | step:${step}`,
      );
    }
    let steps = (num - min) / step;
    await inputRange.focus();
    await inputRange.press("Home");

    for (let i = 0; i < steps; i++) {
      await inputRange.press("ArrowRight");
    }

    let currentVal = Number(await inputRange.inputValue());

    expect(currentVal).toEqual(num);
  }

  async validateSummaryResultoutput(dataTable: DataTable) {
    const summarySectionLocator = this.page.getByTestId("other-inputs-result");
    const resultEmail = summarySectionLocator.getByTestId("result-email");
    const resultPassword = summarySectionLocator.getByTestId("result-password");
    const resultNumber = summarySectionLocator.getByTestId("result-number");
    const resultRange = summarySectionLocator.getByTestId("result-range");

    for (let row of dataTable.hashes()) {
      let emailVal = row.Email;
      let passwordVal = row.Password;
      let numberVal = row.Number;
      let rangeVal = row.Range;

      await expect(resultEmail).toHaveText(emailVal);
      await expect(resultPassword).toContainText(passwordVal);
      await expect(resultNumber).toHaveText(numberVal);
      await expect(resultRange).toHaveText(rangeVal);
    }
  }
}
