@inputChecks
Feature: To validate Input types for Form component
  Feature Description: Different input types for practicing form interactions with Playwright.

  Background: Navigate to Inputs page
    Given I launch playwright-playground url
    When I click on "Inputs" link from navigation tab
    Then I should validate "Inputs" header on screen

  Scenario Outline: Validate text input for different username
    Given I should validate "Text input" header on screen
    When I enter "<username>" in "Enter username" placeholder field
    Then I should validate "You entered: <username>" input result status present on screen

    Examples: "Usename validation for <username>"
      | username |
      | Albert   |
      | Bob      |
      | Clarx    |
      | Jack     |

  Scenario Outline: Validate Other input section such as Email, Password, Date and Range
    And I enter "<email>" in "<email-placeholder>" placeholder field
    And I enter "<password>" in "<psw-placeholder>" placeholder field
    And I enter "<number>" in number input field
    Then I enter "<date>" in date input field
    And I set range to "<number>" by draging and check its updated value
    Then I validate other summary result as per provided data:
      | Email   | Password | Number   | Range    |
      | <email> | •••••    | <number> | <number> |

    Examples: "Test Summat check for email: <email>"
      | email            | email-placeholder | password   | psw-placeholder | number | date       |
      | albert@gmail.com | email@example.com | Albert@123 | Enter password  | 25     | 15-12-2026 |
      | bob@gmail.com    | email@example.com | Bob@123    | Enter password  | 55     | 15-12-2026 |
      | clarx@gmail.com  | email@example.com | Clarx@123  | Enter password  | 35     | 15-12-2026 |
      | jack@gmail.com   | email@example.com | Jack@123   | Enter password  | 45     | 15-12-2026 |
      | fadua@gmail.com  | email@example.com | Fadua@123  | Enter password  | 75     | 15-12-2026 |
