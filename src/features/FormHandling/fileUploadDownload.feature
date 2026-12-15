@fileUpload
Feature: To handle file upload and download functionality
  Feature Description: To perform multiple ways to upload files and file download operation

  Background: Navigate to file upload section
    Given I launch playwright-playground url
    And I should validate "Playwright practice: learn by testing a real app" header on screen
    When I launch and navigate to "forms/file-upload" url page
    Then I should validate "File Upload" header on screen
    And I should validate "A plain file input, an image with rules, and attachments added by a button or by dropping them, then sent to the server." text present on screen

  Scenario: To verify file upload functionality when input type is file .txt
    Then I upload "HelloWorld.txt" in upload a file section
    And I should validate file upload message "Selected file: HelloWorld.txt"
    Then I upload "logo.png" in upload a file section
    And I should validate file upload message "Selected file: logo.png"

  Scenario: To verify file upload functionality when input type is file .png
    Then I upload "HelloWorld.txt" in upload a profile section
    And I should validate error message "HelloWorld.txt is not a PNG or JPEG image." for invalid file type
    Then I upload "logo.png" in upload a profile section
    And I should able to preview "logo.png"
    And I should validate "Remove photo" button is present on screen as "visible" state
    When I click on "Remove photo" button
    Then I should see "Remove photo" button is "hidden"

  @only
  Scenario: To verify file upload functionality via filechooser events
    Then I upload "HelloWorld.txt" in upload a profile section via filechooser
    And I should validate error message "HelloWorld.txt is not a PNG or JPEG image." for invalid file type
    Then I upload "logo.png" in upload a profile section via filechooser
    And I should able to preview "logo.png"
    And I should validate "Remove photo" button is present on screen as "visible" state
    When I click on "Remove photo" button
    Then I should see "Remove photo" button is "hidden"
