Feature: To validate keyboard event on playground site
  Feature Description: Typing, moving focus, shortcuts and held keys: everything a keyboard user does.

  Scenario: To validate keyboard event for Focus and Tab order
    Given I launch playwright-playground url
    When I click on "Keyboard Actions" link from navigation tab
    And I should validate "Keyboard Actions" header on screen
    And I should validate "Typing, moving focus, shortcuts and held keys: everything a keyboard user does." text present on screen
    Then I complete Focus and Tab order portion via keyboard events
