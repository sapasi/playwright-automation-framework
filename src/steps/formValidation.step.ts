import { Given, Then } from "../fixture/uiFixture";
import { DataTable } from "playwright-bdd";

Given(
  "I launch and navigate to {string} url page",
  async ({ formValidation }, url: string) => {
    await formValidation.navigateToUrl(url);
  },
);

Then(
  "I enter {string} in age field",
  async ({ formValidation }, age: string) => {
    await formValidation.enterAge(age);
  },
);

Then(
  "I should validate {string} form validation result section",
  async ({ formValidation }, statusToValidate: string) => {
    await formValidation.validateRegistrationStatusMessage(statusToValidate);
  },
);

Then(
  "I should validate error message {string} for invalid value on registration form",
  async ({ formValidation }, errorMessages: string) => {
    await formValidation.validateRegistrationErrorFieldMessage(errorMessages);
  },
);

Given(
  "I enter {string} in {string} label field",
  async ({ genericAction }, value: string, labelName: string) => {
    await genericAction.enterValueByLable(value, labelName);
  },
);

Then(
  "I should see {string} button is {string}",
  async ({ formValidation }, buttonName: string, state: string) => {
    await formValidation.validateButtonVisibilityByState(buttonName, state);
  },
);

Then(
  "I should validate {string} result status on signup screen",
  async ({ formValidation }, status: string) => {
    await formValidation.validateSignupStatusMessage(status);
  },
);

Then(
  "I enter invalid username in signup page to validate {string} error message on screen",
  async ({ formValidation }, errorMsg: string, dataTable: DataTable) => {
    await formValidation.usernameFieldValidation(errorMsg, dataTable);
  },
);

Then(
  "I enter invalid password in signup page to validate password rules",
  async ({ formValidation }, dataTable: DataTable) => {
    // Step: And I enter invalid password in signup page to validate password rules
    // From: src\features\FormHandling\Formvalidation.feature:69:5
  },
);

Then(
  "I perform {string} keyboard action on screen",
  async ({ genericAction }, action: string) => {
    await genericAction.performKeyboardAction(action);
  },
);
