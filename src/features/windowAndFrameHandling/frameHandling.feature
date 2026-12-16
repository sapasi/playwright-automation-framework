Feature: To handle frame and its components
  Feature Description: Playwright playground Embedded Widget section Frame validation.

  Background: Navigate to Embedded Widget section and Validate the Frame content
    Given I launch playwright-playground url
    When I click on "Embedded Widgets" link from navigation tab
    And I should validate "Embedded Widgets" header on screen
    And I should validate "Frames as real apps use them: loaded late, navigating, talking to the page, opening dialogs, sandboxed, and mocked." text present on screen

  Scenario: To validate support chat section embedded as iframe locator
    And I should validate "Support chat" header on screen
    And I should validate "The chat widget loads 1.5 seconds after you open it." text present on screen
    When I click on "Open chat" button
    Then I validate iframe support chat with conversation log

  Scenario: To validate Account settings section embedded as iframe locator
    And I should validate "Account settings" header on screen
    And I should validate "The button inside this frame asks for confirmation." text present on screen
    Then I validate iframe account settings with conversation log
