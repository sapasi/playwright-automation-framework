import { Given, When, Then } from "../fixture/uiFixture";

Then(
  "I complete Focus and Tab order portion via keyboard events",
  async ({ mouseKeyboardEvent }) => {
    await mouseKeyboardEvent.completeTabNavigationUsingKeyboard();
  },
);

Then(
  "I perform select or deselect file operation",
  async ({ mouseKeyboardEvent }) => {
    await mouseKeyboardEvent.validateFileSelectDeselect();
  },
);

Then(
  "I perform zoomin and zoomout operation in file Zoom with the wheel",
  async ({ mouseKeyboardEvent }) => {
    await mouseKeyboardEvent.validateZoomOperation();
  },
);

Then(
  "I perform drag operation on volume slider",
  async ({ mouseKeyboardEvent }) => {
    await mouseKeyboardEvent.performDragOnSlider();
  },
);

Then("I perform built-in drag operation", async ({ mouseKeyboardEvent }) => {
  await mouseKeyboardEvent.performBuiltInDrag();
});

Then(
  "I perform Sortable list drag operation",
  async ({ mouseKeyboardEvent }) => {
    await mouseKeyboardEvent.performSortedListDrag();
  },
);

Then(
  "I perform Kanban board drag operation",
  async ({ mouseKeyboardEvent }) => {
    // Step: And I perform Kanban board drag operation
    // From: src\features\mouseKeyboardEvents\mouseKeyboardEvent.feature:40:5
  },
);
