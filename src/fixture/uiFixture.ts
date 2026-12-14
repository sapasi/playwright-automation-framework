import { test as base, createBdd } from "playwright-bdd";
import { BasicElement } from "../pages/basicElement.page";
import { GenericAction } from "../utils/genericAction";

type MyFixture = {
  basicElement: BasicElement;
  genericAction: GenericAction;
};

export const test = base.extend<MyFixture>({
  basicElement: async ({ page }, use) => {
    await use(new BasicElement(page));
  },
  genericAction: async ({ page }, use) => {
    await use(new GenericAction(page));
  },
});

export const { Given, When, Then } = createBdd(test);
