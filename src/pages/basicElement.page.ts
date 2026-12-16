import { type Page, type Locator, expect } from "@playwright/test";
import { GenericAction } from "../utils/genericAction";
import type { DataTable } from "playwright-bdd";

type Role = Parameters<Page["getByRole"]>[0];

export class BasicElement {
  readonly page: Page;
  readonly genericAction: GenericAction;
  readonly newsletterOverlays: Locator;
  readonly nativeDialogOverlay: Locator;

  constructor(page: Page) {
    this.page = page;
    this.genericAction = new GenericAction(page);
    this.newsletterOverlays = this.page.getByRole("dialog", {
      name: "Join our newsletter",
    });
    this.nativeDialogOverlay = this.page.getByRole("dialog", {
      name: "Rename project",
    });
  }

  async verifyHeadingState(header: string, state?: string): Promise<void> {
    const headerElement: Locator = this.page.getByRole("heading", {
      name: header,
      exact: true,
    });
    await headerElement.scrollIntoViewIfNeeded();
    await this.genericAction.elementStateValidation(headerElement, state);
  }

  async clickOnButton(buttonName: string): Promise<void>;

  async clickOnButton(
    buttonName: string,
    clickCount: number,
    buttonClick: "left" | "right" | "middle",
  ): Promise<void>;

  async clickOnButton(
    buttonName: string,
    clickCount: number = 1,
    buttonClick: "left" | "right" | "middle" = "left",
  ): Promise<void> {
    const buttonToClick = this.page.getByRole("button", {
      name: buttonName,
      exact: true,
    });
    await this.genericAction.clickOnElement(
      buttonToClick,
      clickCount,
      buttonClick,
    );
  }

  async clickOnLink(linkName: string) {
    const linkElement = this.page.getByRole("link", {
      name: linkName,
      exact: true,
    });
    await this.genericAction.clickOnElement(linkElement);
  }

  async clickOnLinkFromNavigationTab(linkName: string) {
    const linkElement = this.page.locator(".nav-section").getByRole("link", {
      name: linkName,
      exact: true,
    });
    await this.genericAction.clickOnElement(linkElement);
  }

  async validateResultStatus(statusToMatch: string) {
    await this.page.getByTestId("button-result").scrollIntoViewIfNeeded();
    const status = await this.page.getByTestId("button-result").textContent();
    expect(status).toEqual(statusToMatch);
  }

  async validateElementByState(
    elementName: string,
    state?: string,
    role?: Role,
  ) {
    const locator = this.page.getByRole(role ?? "button", {
      name: elementName,
    });
    await this.genericAction.elementStateValidation(
      locator,
      state ?? "visible",
    );
  }

  async validateDataTableElements(dataTable: DataTable) {
    for (let row of dataTable.hashes()) {
      const elementName = row.ElementName;
      const elementRole = row.Role;
      const elementState = row.State;

      const locator = await this.genericAction.generateElement(
        elementRole,
        elementName,
      );

      await this.genericAction.elementStateValidation(locator, elementState);
    }
  }

  async addLocatorHandler(overlayName: string, projectName?: string) {
    switch (overlayName?.toLowerCase()) {
      case "newsletter":
        await this.genericAction.handleNewsletterOverlay(
          this.newsletterOverlays,
        );
        break;
      case "nativedialog":
        await this.genericAction.handleNativeDialogOverlay(
          this.nativeDialogOverlay,
          projectName,
        );
        break;
    }
  }
}
