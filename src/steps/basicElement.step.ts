import type { DataTable } from "playwright-bdd";
import type { Page } from "@playwright/test";
import { Given, When, Then } from "../fixture/uiFixture";

type Role = Parameters<Page["getByRole"]>[0];

Given("I launch playwright-playground url", async ({ genericAction }) => {
  await genericAction.launchUrl("/");
});

When("I click on {string} link", async ({ basicElement }, linkName: string) => {
  await basicElement.clickOnLink(linkName);
});

When(
  "I click on {string} link from navigation tab",
  async ({ basicElement }, linkName: string) => {
    await basicElement.clickOnLinkFromNavigationTab(linkName);
  },
);

When(
  "I should validate {string} header on screen",
  async ({ basicElement }, header: string) => {
    await basicElement.verifyHeadingState(header, "visible");
  },
);

When(
  "I should validate {string} text present on screen",
  async ({ genericAction }, textOnScreen: string) => {
    await genericAction.validateTextOnScreen(textOnScreen);
  },
);

When(
  "I click on {string} button",
  async ({ basicElement }, buttonName: string) => {
    await basicElement.clickOnButton(buttonName);
  },
);

When(
  "I should validate {string} result status present on screen",
  async ({ basicElement }, status: string) => {
    await basicElement.validateResultStatus(status);
  },
);

Then(
  "I should validate {string} button is present on screen as {string} state",
  async ({ basicElement }, buttonName: string, state: string) => {
    await basicElement.validateElementByState(buttonName, state);
  },
);

When(
  "I should validate below elements on screen:",
  async ({ basicElement }, dataTable: DataTable) => {
    await basicElement.validateDataTableElements(dataTable);
  },
);

When(
  "I click on {string} button {int} times with {string} mouse option",
  async (
    { basicElement },
    buttonName: string,
    clickCount: number,
    buttonClick: "left" | "right" | "middle",
  ) => {
    await basicElement.clickOnButton(buttonName, clickCount, buttonClick);
  },
);

Then(
  "I add elementLocatorHandle to the page instance for {string} screen",
  async ({ basicElement }, overlayName: string) => {
    await basicElement.addLocatorHandler(overlayName);
  },
);

Then(
  "I add elementLocatorHandle for {string} screen with new project name as {string}",
  async ({ basicElement }, overlayName: string, projectName: string) => {
    await basicElement.addLocatorHandler(overlayName, projectName);
  },
);
