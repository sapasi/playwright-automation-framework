Feature: To handle multiple Tab and windows page

  Background: Navigate to Tabs & Windows section and Validate the Page content
    Given I launch playwright-playground url
    When I click on "Tabs & Windows" link from navigation tab
    And I should validate "Tabs & Windows" header on screen
    And I should validate "New tabs, popup windows, a sign-in popup that talks back to the page, and tabs that keep each other up to date." text present on screen

  Scenario: To validate New tab and new window feature - New Tab
    Given I should validate "New tab and new window" header on screen
    And I should validate below elements on screen:
      | ElementName         | Role   | State   |
      | Open help article   | link   | visible |
      | Open preview window | button | visible |
    When I click on "Open help article" link to validate Help article tab

  Scenario: To validate New tab and new window feature - New Window
    Given I should validate "New tab and new window" header on screen
    And I should validate below elements on screen:
      | ElementName         | Role   | State   |
      | Open help article   | link   | visible |
      | Open preview window | button | visible |
    Then I click on "Open preview window" button to open preview window and close it

  Scenario: To validate Sign in with a provider feature
    Given I should validate "Sign in with a provider" header on screen
    And I should validate below elements on screen:
      | ElementName          | Role   | State   |
      | Sign in with Acme ID | button | visible |
    When I click on "Sign in with Acme ID" button to open Acme signin window
