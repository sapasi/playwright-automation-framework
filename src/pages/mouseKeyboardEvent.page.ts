import { type Page, type Locator, expect } from "@playwright/test";
import { GenericAction } from "../utils/genericAction";

export class MouseKeyboardEvent {
  readonly page: Page;
  readonly genericAction: GenericAction;
  readonly fullname: Locator;
  readonly emailField: Locator;

  constructor(page: Page) {
    this.page = page;
    this.genericAction = new GenericAction(this.page);
    this.fullname = this.page.getByLabel("Full name", { exact: true });
    this.emailField = this.page.getByLabel("Email", { exact: true });
  }

  async completeTabNavigationUsingKeyboard() {
    await expect(this.fullname).toBeVisible();
    await this.fullname.fill("Albert");
    await this.page.keyboard.press("Tab");
    await this.page.keyboard.insertText("albert@gmail.com");

    const giftWrap = this.page.getByLabel("Gift wrap", { exact: true });
    await expect(giftWrap).not.toBeChecked();

    await this.page.keyboard.press("Tab");
    await this.page.keyboard.press("Space");

    await expect(giftWrap).toBeChecked();

    await this.page.keyboard.press("Tab");

    await this.page.keyboard.press("ArrowDown");

    await this.page.keyboard.press("Tab");

    await this.page.keyboard.press("Enter");

    await expect(this.page.getByRole("status")).toHaveText(
      "Saved: Albert, albert@gmail.com, gift wrap, Express delivery",
    );

    await this.page.keyboard.down("Shift");
    await this.page.keyboard.down("Tab");
    await this.page.keyboard.up("Tab");
    await this.page.keyboard.up("Shift");
    await this.page.keyboard.press("ArrowUp");
    await this.page.keyboard.press("Shift+Tab");

    // await this.page.keyboard.up("Shift");
    await this.page.keyboard.press("Space");
    await this.page.keyboard.press("Tab");
    await this.page.keyboard.press("Tab");
    await this.page.keyboard.press("Enter");

    await expect(this.page.getByRole("status")).toHaveText(
      "Saved: Albert, albert@gmail.com, no gift wrap, Standard delivery",
    );
  }

  async validateFileSelectDeselect() {
    // 1. Mouse move + click > validate single file selected
    let statusField = this.page
      .locator(".test-card")
      .filter({ has: this.page.getByRole("heading", { name: "Select Files" }) })
      .getByRole("status");

    await expect(statusField).toHaveText("No files selected");

    const listItem: Locator = await this.page
      .getByRole("listbox", { name: "Files" })
      .locator("li");

    let L1_positionX =
      (await listItem.nth(0).boundingBox()).x +
      (await listItem.nth(0).boundingBox()).width / 2;

    let L1_positionY =
      (await listItem.nth(0).boundingBox()).y +
      (await listItem.nth(0).boundingBox()).height / 2;

    await this.page.mouse.click(L1_positionX, L1_positionY);
    await expect(statusField).toHaveText("1 selected: budget.xlsx");

    // 2. Above 1st element should be selected -- now click on shift and click on 3rd element - this will auto select 2nd element - 1-2-3 were getting selecteds
    let L3_positionX =
      (await listItem.nth(2).boundingBox()).x +
      (await listItem.nth(2).boundingBox()).width / 2;

    let L3_positionY =
      (await listItem.nth(2).boundingBox()).y +
      (await listItem.nth(2).boundingBox()).height / 2;

    await this.page.keyboard.down("Shift");
    await this.page.mouse.move(L3_positionX, L3_positionY);
    await this.page.mouse.click(L3_positionX, L3_positionY);
    await this.page.keyboard.up("Shift");

    await expect(statusField).toHaveText(
      "3 selected: budget.xlsx, contract.pdf, logo.png",
    );

    // 3. Cntl + Click on 3rd element -- which will deselct 3rd on and only 1 and 2 file now selected
    await this.page.keyboard.down("Control");
    await this.page.mouse.move(L3_positionX, L3_positionY);
    await this.page.mouse.click(L3_positionX, L3_positionY);
    await this.page.keyboard.up("Control");

    await expect(statusField).toHaveText(
      "2 selected: budget.xlsx, contract.pdf",
    );
  }

  async validateZoomOperation() {
    //1. Zoom to max and validate status
    let statusField = this.page
      .locator(".test-card")
      .filter({
        has: this.page.getByRole("heading", { name: "Zoom with the wheel" }),
      })
      .getByRole("status");

    await expect(
      statusField,
      "Default zoom size when screen loaded",
    ).toHaveText("Zoom: 100%");

    let map = this.page.getByTestId("zoom-box").getByText("Map");
    await expect(map).toBeVisible();
    await expect(map).toBeEnabled();

    let x = (await map.boundingBox()).x + (await map.boundingBox()).width / 2;
    let y = (await map.boundingBox()).y + (await map.boundingBox()).height / 2;

    await this.page.mouse.move(x, y);

    // Zoom in
    await this.page.mouse.wheel(0, -1000);

    while ((await statusField.textContent()) !== "Zoom: 200%") {
      await this.page.mouse.wheel(0, -1000);
    }

    // Validate zoom in
    await expect(statusField).toHaveText("Zoom: 200%");

    // Zoom out
    await this.page.mouse.wheel(0, 500);

    while ((await statusField.textContent()) !== "Zoom: 50%") {
      await this.page.mouse.wheel(0, 1000);
    }

    // Validate default zoom restored
    await expect(statusField).toHaveText("Zoom: 50%");
  }

  async performDragOnSlider() {
    // 1. Slider locator
    let slider = this.page.getByRole("slider", { name: "Volume" });
    let status = this.page
      .locator(".test-card")
      .filter({
        has: this.page.getByRole("heading", { name: "Volume slider" }),
      })
      .getByRole("status");

    await slider.click();

    while ((await status.textContent()) !== "Volume: 0") {
      await this.page.keyboard.press("ArrowLeft");
    }

    await expect(status).toHaveText("Volume: 0");

    for (let i = 1; i <= 10; i++) {
      await this.page.keyboard.press("ArrowRight");
      await expect(status).toHaveText(`Volume: ${i * 10}`);
    }
  }

  async performBuiltInDrag() {
    let builtInDragStatus = this.page.getByTestId("drag-drop-result");

    await expect(builtInDragStatus).toHaveText("Drag and drop not completed");

    let dragMe = this.page.getByTestId("drag-source");
    let dragHere = this.page.getByTestId("drop-target");

    await dragMe.dragTo(dragHere);

    await expect(builtInDragStatus).toHaveText("Drag and drop completed");
    await expect(dragHere).toHaveText("Element dropped!");
  }

  async performSortedListDrag() {
    let status = this.page.getByTestId("sortable-status");
    await status.scrollIntoViewIfNeeded();
    await this.page.getByRole("heading", { name: "Sortable list" }).click();
    await expect(status).toHaveText("Nothing moved yet");
    await this.page.keyboard.press("Tab");
    await this.page.keyboard.press("Space");
    await expect(status).toHaveText("Picked up Write tests. Position 1 of 5.");
    for (let i = 2; i <= 5; i++) {
      await this.page.keyboard.press("ArrowDown");
      await expect(status).toHaveText(
        `Write tests moved to position ${i} of 5.`,
      );
    }
    await this.page.keyboard.press("Space");
    await expect(status).toHaveText("Dropped Write tests at position 5");
  }
}
