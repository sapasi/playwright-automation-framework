import { DataTable } from "playwright-bdd";
import { Then } from "../fixture/uiFixture";

Then(
  "I perform {string} on {string} checkbox",
  async ({ checkboxAction }, checkType: string, name: string) => {
    await checkboxAction.performCheckOnCheckbox(name, checkType);
  },
);

Then(
  "I should validate current state of checkbox as below:",
  async ({ checkboxAction }, dataTable: DataTable) => {
    await checkboxAction.validateCurrentCheckboxState(dataTable);
  },
);
