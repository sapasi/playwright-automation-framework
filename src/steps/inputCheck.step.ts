import { DataTable } from "playwright-bdd";
import type { Page } from "@playwright/test";
import { Given, When, Then } from "../fixture/uiFixture";

type Role = Parameters<Page["getByRole"]>[0];

When(
  "I enter {string} in {string} placeholder field",
  async ({ genericAction }, value: string, placeholder: string) => {
    await genericAction.enterValueByPlaceholder(value, placeholder);
  },
);

When(
  "I enter {string} in number input field",
  async ({ inputCheck }, numbers: string) => {
    await inputCheck.enterValueInNumberField(numbers);
  },
);

Then(
  "I enter {string} in date input field",
  async ({ inputCheck }, date: string) => {
    await inputCheck.enterValueInDateField(date);
  },
);

Then(
  "I set range to {string} by draging and check its updated value",
  async ({ inputCheck }, range: number) => {
    await inputCheck.setRange(Number(range));
  },
);

Then(
  "I should validate {string} input result status present on screen",
  async ({ inputCheck }, arg: string) => {
    await inputCheck.validateResultStatus(arg);
  },
);

Then(
  "I validate other summary result as per provided data:",
  async ({ inputCheck }, dataTable: DataTable) => {
    await inputCheck.validateSummaryResultoutput(dataTable);
  },
);
