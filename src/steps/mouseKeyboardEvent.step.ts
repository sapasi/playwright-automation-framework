import { Given, When, Then } from "../fixture/uiFixture";

Then(
  "I complete Focus and Tab order portion via keyboard events",
  async ({ mouseKeyboardEvent }) => {
    await mouseKeyboardEvent.completeTabNavigationUsingKeyboard();
  },
);
