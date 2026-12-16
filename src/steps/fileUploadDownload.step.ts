import { Then } from "../fixture/uiFixture";

Then(
  "I upload {string} in upload a file section",
  async ({ fileUploadDownload }, fileName: string) => {
    await fileUploadDownload.fileUploadByType(fileName);
  },
);

Then(
  "I upload {string} in upload a profile section via filechooser",
  async ({ fileUploadDownload }, fileName: string) => {
    await fileUploadDownload.fileUploadByFilechooser(fileName);
  },
);

Then(
  "I upload {string} in upload a profile section",
  async ({ fileUploadDownload }, fileName: string) => {
    await fileUploadDownload.fileUploadByProfile(fileName);
  },
);

Then(
  "I should validate error message {string} for invalid file type",
  async ({ fileUploadDownload }, errorMsg: string) => {
    await fileUploadDownload.validateInvalidFileFormat(errorMsg);
  },
);

Then(
  "I should validate file upload message {string}",
  async ({ fileUploadDownload }, errorMsg: string) => {
    await fileUploadDownload.validateUploadedFileType(errorMsg);
  },
);

Then(
  "I should able to preview {string}",
  async ({ fileUploadDownload }, previewUpload: string) => {
    await fileUploadDownload.previewUploadPhoto(previewUpload);
  },
);

Then(
  "I click on {string} as {string} and validate download functionality",
  async (
    { fileUploadDownload },
    name: string,
    elementType: "button" | "link",
  ) => {
    await fileUploadDownload.validateFileDownload(name, elementType);
  },
);

Then(
  "I select {string} file format",
  async ({ fileUploadDownload }, fileType: string) => {
    await fileUploadDownload.selectFileFormatFromDropdown(fileType);
  },
);

Then(
  "I should see result status on screen as {string}",
  async ({ fileUploadDownload }, statusMsg: string) => {
    await fileUploadDownload.validateFileDownloadStatus(statusMsg);
  },
);
