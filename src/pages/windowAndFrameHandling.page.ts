import type { Page, Locator, TestInfo } from "@playwright/test";
import { expect } from "@playwright/test";
import { GenericAction } from "../utils/genericAction";

export class WindowAndFrameHandle {
  readonly page: Page;
  readonly testInfo: TestInfo;
  readonly geneticAction: GenericAction;
  readonly result: Locator;
  constructor(page: Page, testInfo: TestInfo) {
    this.page = page;
    this.testInfo = testInfo;
    this.geneticAction = new GenericAction(this.page);
    this.result = this.page.getByRole("status");
  }

  async validateHelpArticleTab(linkToClick: string) {
    let helpArticleButton = this.geneticAction.generateElement(
      "link",
      linkToClick,
      true,
    );

    let [newPage] = await Promise.all([
      this.page.waitForEvent("popup"),
      (await helpArticleButton).click(),
    ]);

    await expect(newPage).toHaveTitle("Help article · QA Playground");

    const newTabHeading = newPage.getByRole("heading", {
      name: "Help article",
    });
    const newTabDescription = newPage
      .getByRole("paragraph")
      .filter({ hasText: "This page was opened in a new browser tab." });

    const workingTabHeader = newPage.getByRole("heading", {
      name: "Working with tabs",
    });

    await expect(newTabHeading).toBeVisible();
    await expect(newTabDescription).toBeVisible();
    await expect(workingTabHeader).toBeVisible();

    await newPage.close();

    expect(newPage.isClosed()).toBe(true);
  }

  async validatePreviewWindow(buttonToClick: string) {
    let previewButton = this.geneticAction.generateElement(
      "button",
      buttonToClick,
    );

    let [newPage] = await Promise.all([
      this.page.waitForEvent("popup"),
      (await previewButton).click(),
    ]);

    await expect(newPage).toHaveTitle("Preview · QA Playground");

    const newTabHeading = newPage.getByRole("heading", {
      name: "Preview",
    });
    const newTabDescription = newPage
      .getByRole("paragraph")
      .filter({ hasText: "This page was opened in a new browser window." });

    const workingTabHeader = newPage.getByRole("heading", {
      name: "Popup window",
    });

    const closeWindowButton = newPage.getByRole("button", {
      name: "Close window",
    });

    await expect(newTabHeading).toBeVisible();
    await expect(newTabDescription).toBeVisible();
    await expect(workingTabHeader).toBeVisible();

    await closeWindowButton.click();

    expect(newPage.isClosed()).toBe(true);
  }

  async validateSignInWindow(buttonToClick: string) {
    const SignInWindowButton = await this.geneticAction.generateElement(
      "button",
      buttonToClick,
      true,
    );

    let [newWindow] = await Promise.all([
      this.page.waitForEvent("popup"),
      this.geneticAction.clickOnElement(SignInWindowButton),
    ]);

    await expect(newWindow).toHaveTitle("Sign in · Acme ID");

    await expect(
      newWindow.getByRole("paragraph").filter({ hasText: "Acme ID" }),
    ).toBeVisible();

    await expect(
      newWindow.getByRole("heading", {
        name: "Sign in to continue to QA Playground",
      }),
    ).toBeVisible();

    await newWindow.getByLabel("Email").fill("Albert@gmail.com");
    await newWindow.getByLabel("Password").fill("Password1");
    await newWindow.getByRole("button", { name: "Allow" }).click();

    expect(newWindow.isClosed()).toBe(true);

    await expect(this.page.getByRole("status")).toHaveText(
      "Signed in as Albert@gmail.com",
    );
    let signOutButton = this.page.getByRole("button", { name: "Sign out" });
    await signOutButton.click();
    await expect(this.page.getByRole("status")).toBeHidden();
    await expect(signOutButton).not.toBeAttached();
  }

  async validateSupportChatiFrame() {
    let supportCharFrame = this.page.frameLocator(
      "iframe[title='Support chat']",
    );

    await expect(
      supportCharFrame.getByRole("heading", { name: "Support chat" }),
    ).toBeVisible();

    await supportCharFrame.getByLabel("Message").fill("Hello World");
    await supportCharFrame.getByRole("button", { name: "Send" }).click();

    await expect(supportCharFrame.getByRole("log").locator("li")).toHaveCount(
      2,
    );

    let expectedLog = [
      "You: Hello World",
      "Agent: Thanks! We'll reply within a day.",
    ];

    let logs = await supportCharFrame.getByRole("log").locator("li").all();

    await expect(logs[0]).toHaveText(expectedLog[0]);
    await expect(logs[1]).toHaveText(expectedLog[1]);
  }

  async validateAccountSettingsFrame() {
    const dangerZone = this.page.frameLocator(
      "iframe[title='Account settings']",
    );

    await expect(
      dangerZone.getByRole("heading", { name: "Danger zone" }),
    ).toBeVisible();

    const deleteAccountButton = dangerZone.getByRole("button", {
      name: "Delete account",
    });

    const dialogEvent = this.page.waitForEvent("dialog");

    const clickState = deleteAccountButton.click();

    const dialog = await dialogEvent;

    expect(dialog.type()).toBe("confirm");

    expect(dialog.message()).toBe(
      "Delete your account? This cannot be undone.",
    );

    await dialog.accept();

    await clickState;

    await expect(dangerZone.getByRole("status")).toHaveText("Account deleted");
  }

  async validateDialog(alertType: string) {
    const dialogButton = this.page.getByRole("button", { name: alertType });
    const dialogEvent = this.page.waitForEvent("dialog");
    let alertEvent, dialog;

    switch (alertType?.trim().toLowerCase()) {
      case "alert":
        alertEvent = dialogButton.click();
        dialog = await dialogEvent;

        expect(dialog.type()).toBe(alertType.toLowerCase());
        expect(dialog.message()).toBe("This is an alert dialog");
        dialog.accept();
        await alertEvent;
        await expect(this.result).toHaveText("Alert was displayed");
        break;

      case "prompt":
        alertEvent = dialogButton.click();
        dialog = await dialogEvent;

        expect(dialog.type()).toBe(alertType.toLowerCase());
        dialog.accept("Albert");
        await alertEvent;
        await expect(this.result).toHaveText("Hello, Albert");
        break;

      case "confirm":
        alertEvent = dialogButton.click();
        dialog = await dialogEvent;

        expect(dialog.type()).toBe(alertType.toLowerCase());
        expect(dialog.message()).toBe("Do you want to continue?");
        dialog.accept();
        await alertEvent;
        await expect(this.result).toHaveText("Confirm accepted");
        break;
      default:
        if (
          !alertType.trim() ||
          alertType === undefined ||
          alertType === null
        ) {
          throw new Error(`${alertType} is not a valid dialog type`);
        }
    }
  }
}
