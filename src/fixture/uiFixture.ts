import { test as base, createBdd } from "playwright-bdd";
import { BasicElement } from "../pages/basicElement.page";
import { GenericAction } from "../utils/genericAction";
import { InputChecks } from "../pages/inputCheck.page";
import { CheckboxValidation } from "../pages/checkboxValidation.page";
import { FormValidation } from "../pages/formValidation.page";
import { FileUploadDownload } from "../pages/fileUploadDownload.page";
import { WindowAndFrameHandle } from "../pages/windowAndFrameHandling.page";
import { MouseKeyboardEvent } from "../pages/mouseKeyboardEvent.page";

type MyFixture = {
  basicElement: BasicElement;
  genericAction: GenericAction;
  inputCheck: InputChecks;
  checkboxAction: CheckboxValidation;
  formValidation: FormValidation;
  fileUploadDownload: FileUploadDownload;
  windowFrameHandle: WindowAndFrameHandle;
  mouseKeyboardEvent: MouseKeyboardEvent;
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
  fileUploadDownload: async ({ page }, use, testInfo) => {
    await use(new FileUploadDownload(page, testInfo));
  },
  windowFrameHandle: async ({ page }, use, testInfo) => {
    await use(new WindowAndFrameHandle(page, testInfo));
  },
  mouseKeyboardEvent: async ({ page }, use) => {
    await use(new MouseKeyboardEvent(page));
  },
});

export const { Given, When, Then } = createBdd(test);
