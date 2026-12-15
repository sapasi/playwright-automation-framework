Feature: To perform testing checked and unchecked states
  Feature Description: Checkboxes for testing checked and unchecked states.

  Scenario: To validate Checkboxes checked and unchecked states
    Given I launch playwright-playground url
    When I click on "Checkboxes" link from navigation tab
    Then I should validate "Checkboxes" header on screen
    And I should validate "Checkboxes for testing checked and unchecked states." text present on screen
    And I should validate "Checkbox examples" header on screen
    Then I should validate current state of checkbox as below:
      | section    | state     |
      | Newsletter | unchecked |
      | Terms      | unchecked |
    And I perform "check" on "Subscribe to newsletter" checkbox
    Then I should validate current state of checkbox as below:
      | section    | state     |
      | Newsletter | checked   |
      | Terms      | unchecked |
    And I perform "check" on "Accept terms and conditions" checkbox
    Then I should validate current state of checkbox as below:
      | section    | state   |
      | Newsletter | checked |
      | Terms      | checked |
    And I perform "uncheck" on "Subscribe to newsletter" checkbox
    And I perform "uncheck" on "Accept terms and conditions" checkbox
    Then I should validate current state of checkbox as below:
      | section    | state     |
      | Newsletter | unchecked |
      | Terms      | unchecked |
