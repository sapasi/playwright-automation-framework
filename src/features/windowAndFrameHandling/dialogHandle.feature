Feature: To handle dialog - Alert, Prompt and Confirm dialog
  Feature Description: Playwright playground dialog validation.

  Background: Navigate to dialog section and Validate Alert, Prompt and Confirm dialog
    Given I launch playwright-playground url
    When I click on "JavaScript Dialogs" link from navigation tab
    And I should validate "JavaScript Dialogs" header on screen
    And I should validate "The browser's own alert, confirm and prompt boxes, and the \"Leave site?\" warning. They are not part of the page, so you handle them with events, not locators." text present on screen

  Scenario Outline: To validate Alert, Prompt and Confirm dialog
    And I should validate "Alert, confirm and prompt" header on screen
    And I validate dialog section for "<dialogType>" dialog types

    Examples: "Handling event type : <dialogType>"
      | dialogType |
      | Alert      |
      | Prompt     |
      | Confirm    |
