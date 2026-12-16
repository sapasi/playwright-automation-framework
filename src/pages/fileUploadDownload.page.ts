import { type Page, type Locator, type TestInfo } from "@playwright/test";
import { expect } from "@playwright/test";
import { GenericAction } from "../utils/genericAction";
import path from "node:path";
import fs from "node:fs";

export class FileUploadDownload {
  readonly page: Page;
  readonly genericAction: GenericAction;
  readonly testInfo: TestInfo;
  readonly profileFileChooseButton: Locator;
  readonly exportFormatLocator: Locator;
  readonly resultStatus: Locator;

  constructor(page: Page, testInfo: TestInfo) {
    this.page = page;
    this.testInfo = testInfo;
    this.genericAction = new GenericAction(this.page);
    this.profileFileChooseButton = this.page.locator("#profile-photo");
    this.exportFormatLocator = this.page.locator("#export-format");
    this.resultStatus = this.page.getByRole("status");
  }

  async fileUploadByType(filename: string) {
    await this.genericAction.elementStateValidation(
      this.page.getByLabel("Choose file"),
      "visible",
    );

    let fileToUpload = path.resolve(
      process.cwd(),
      "documents",
      "fileToUpload",
      filename,
    );

    if (!fs.existsSync(fileToUpload)) {
      throw new Error(`${filename} is not present at path: ${fileToUpload}`);
    }
    await this.page.locator("#file-upload").setInputFiles(fileToUpload);
    let pageSS = await this.page.screenshot({
      fullPage: true,
    });
    await this.testInfo.attach("Upload File screen", {
      body: pageSS,
      contentType: "image/png",
    });
  }

  async fileUploadByProfile(filename: string) {
    await this.genericAction.elementStateValidation(
      this.page.getByLabel("Profile photo"),
      "visible",
    );

    let fileToUpload = path.resolve(
      process.cwd(),
      "documents",
      "fileToUpload",
      filename,
    );

    if (!fs.existsSync(fileToUpload)) {
      throw new Error(`${filename} is not present at path: ${fileToUpload}`);
    }
    await this.profileFileChooseButton.setInputFiles(fileToUpload);
    let pageSS = await this.page.screenshot({
      fullPage: true,
    });
    await this.testInfo.attach("Upload File screen", {
      body: pageSS,
      contentType: "image/png",
    });
  }

  async fileUploadByFilechooser(fileName: string) {
    await this.genericAction.elementStateValidation(
      this.profileFileChooseButton,
      "visible",
    );

    let fileToUpload = path.resolve(
      process.cwd(),
      "documents",
      "fileToUpload",
      fileName,
    );

    let [fileChooser] = await Promise.all([
      this.page.waitForEvent("filechooser"),
      this.profileFileChooseButton.click(),
    ]);

    await fileChooser.setFiles(fileToUpload);

    await this.testInfo.attach("FileChooser File upload", {
      body: await this.page.screenshot(),
      contentType: "image/png",
    });
  }

  async validateInvalidFileFormat(fileName: string) {
    let errorMsg = await this.page.getByRole("alert").textContent();
    expect(errorMsg).toContain(`${fileName}`);
  }

  async validateUploadedFileType(fileName: string) {
    let errorMsg = await this.page.getByTestId("uploaded-file").textContent();
    expect(errorMsg).toContain(`${fileName}`);
  }

  async previewUploadPhoto(fileName: string) {
    let preview = this.page.getByAltText(`Preview of ${fileName}`);
    await expect(preview).toBeVisible();
  }

  async selectFileFormatFromDropdown(format: string) {
    await this.genericAction.clickOnElement(this.exportFormatLocator);
    await this.genericAction.selectDropdownOptions(
      this.exportFormatLocator,
      format,
    );

    await expect(
      this.page.getByRole("button", { name: `Export users as ${format}` }),
    ).toBeVisible();
  }

  async validateFileDownload(
    elementName: string,
    elementType: "button" | "link",
  ) {
    const buttonToClick = this.page.getByRole(elementType, {
      name: elementName,
      exact: true,
    });

    await this.genericAction.handleFileDownloadEvent(buttonToClick);
  }

  async validateFileDownloadStatus(statusMessage: string) {
    await this.genericAction.validateTextOnScreenByLocator(
      this.resultStatus,
      statusMessage,
    );
  }
}
