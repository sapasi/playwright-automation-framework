import { test as base, createBdd } from "playwright-bdd";
import { BasicElement } from "../pages/basicElement.page";
import { GenericAction } from "../utils/genericAction";
import { InputChecks } from "../pages/inputCheck.page";
import { CheckboxValidation } from "../pages/checkboxValidation.page";
import { FormValidation } from "../pages/formValidation.page";

type MyFixture = {
  basicElement: BasicElement;
  genericAction: GenericAction;
  inputCheck: InputChecks;
  checkboxAction: CheckboxValidation;
  formValidation: FormValidation;
};

export const test = base.extend<MyFixture>({
  basicElement: async ({ page }, use) => {
    await use(new BasicElement(page));
  },
  genericAction: async ({ page }, use) => {
    await use(new GenericAction(page));
  },
  inputCheck: async ({ page }, use) => {
    await use(new InputChecks(page));
  },
  checkboxAction: async ({ page }, use) => {
    await use(new CheckboxValidation(page));
  },
  formValidation: async ({ page }, use) => {
    await use(new FormValidation(page));
  },
});

export const { Given, When, Then } = createBdd(test);
