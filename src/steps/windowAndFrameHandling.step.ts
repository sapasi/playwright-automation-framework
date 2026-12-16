import { Given, When, Then } from "../fixture/uiFixture";

When(
  "I click on {string} link to validate Help article tab",
  async ({ windowFrameHandle }, linkToClick: string) => {
    await windowFrameHandle.validateHelpArticleTab(linkToClick);
  },
);

Then(
  "I click on {string} button to open preview window and close it",
  async ({ windowFrameHandle }, buttonToClick: string) => {
    await windowFrameHandle.validatePreviewWindow(buttonToClick);
  },
);

When(
  "I click on {string} button to open Acme signin window",
  async ({ windowFrameHandle }, buttonToClick: string) => {
    await windowFrameHandle.validateSignInWindow(buttonToClick);
  },
);

Then(
  "I validate iframe support chat with conversation log",
  async ({ windowFrameHandle }) => {
    await windowFrameHandle.validateSupportChatiFrame();
  },
);

Then(
  "I validate iframe account settings with conversation log",
  async ({ windowFrameHandle }) => {
    await windowFrameHandle.validateAccountSettingsFrame();
  },
);

When(
  "I validate dialog section for {string} dialog types",
  async ({ windowFrameHandle }, alertType: string) => {
    await windowFrameHandle.validateDialog(alertType);
  },
);
