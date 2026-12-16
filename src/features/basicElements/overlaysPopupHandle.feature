Feature: To handle overlay pages by addLocatorHandle
  Feature Description: Scenarios cover to handle popup, overlay or banner appears in screen
  which needs to be handle before proceeding. The addLocatorHandle has been attached to
  the test runner so whenever page, popup or banner appears it will auto handle.

  Scenario: To handle default newsletter overlays which appears in Modals and Overlays screen
    Given I launch playwright-playground url
    And I add elementLocatorHandle to the page instance for "newsletter" screen
    When I click on "Modals & Overlays" link from navigation tab
    Then I should validate "Modals & Overlays" header on screen
    And I should validate "Dialogs built into the page: a native <dialog>, a custom modal, one modal on top of another, and a popup that shows up whenever it likes." text present on screen
    Then I add elementLocatorHandle for "nativedialog" screen with new project name as "Apollo Pharmacy"
    And I click on "Rename project" button
    And I should validate "Project renamed to Apollo Pharmacy" text present on screen
