@Form
Feature: Form component validation
  Feature Description: This Feature covers Form filling, Auto complete field check,
  File upload/download and Overlay handling

  Background: Navigate to Form section
    Given I launch and navigate to "forms/validation" url page
    When I click on "Form Validation" link from navigation tab
    Then I should validate "Form Validation" header on screen
    And I should validate "Registration Form" header on screen

  Scenario Outline: To validate registration form for email: <email>
    And I should validate "Some emails are already registered, for example taken@example.com. Only the server knows." text present on screen
    And I enter "<email>" in "name@example.com" placeholder field
    And I enter "<age>" in age field
    When I click on "Create account" button
    Then I should validate "Form submitted successfully" form validation result section

    Examples: "Registration email: <email>"
      | email            | age |
      | albert@gmail.com | 23  |
      | bob@yahoo.in     | 32  |
      | Anna@ourkut.com  | 33  |

  Scenario Outline: To verify registering with already existing email - Field Validation
    And I enter "<email>" in "name@example.com" placeholder field
    And I enter "<age>" in age field
    When I click on "Create account" button
    Then I should validate error message "<errorMessage>" for invalid value on registration form

    Examples: "validating: <Scenatios>"
      | Scenarios                            | email             | age | errorMessage                               |
      | Invalid Email and Valid Age          | taken@example.com | 23  | An account with this email already exists. |
      | Invalid Email and Valid Age          | taken@example.com | 32  | An account with this email already exists. |
      | valid mail and invalid age : MAX AGE | Anna@ourkut.com   | 101 | You must be between 18 and 100 years old.  |
      | Invalid Email and Valid Age          | taken@example.com | 43  | An account with this email already exists. |
      | valid email and blank age            | bret@yahoo.in     |     | Age is required.                           |
      | valid mail and invalid age : MIN AGE | Alex@ourkut.com   | 17  | You must be between 18 and 100 years old.  |
      | blank email and valid age            |                   | 23  | Email address is required.                 |

  Scenario Outline: To validate Signup form with random user - Positive flow
    Given I should validate "Sign-up with live checks" header on screen
    And I should validate "The username is checked when you leave the field. The password rules update as you type." text present on screen
    And I should see "Sign up" button is "disabled"
    And I enter "<username>" in "Username" label field
    And I enter "<password>" in "Password" label field
    And I enter "<confirmPsw>" in "Confirm password" label field
    Then I should see "Sign up" button is "enabled"
    Then I click on "Sign up" button
    And I should validate "Welcome, <username>!" result status on signup screen

    Examples: "Signup form flow for user: <username>"
      | username | password  | confirmPsw |
      | Alberto  | Password1 | Password1  |
      | Mohito   | Password2 | Password2  |
      | Benny    | Password3 | Password3  |
      | Herny    | Password4 | Password4  |
      | Chlark   | Password5 | Password5  |

  Scenario: To validate Signup form with random user - Field error check flow
    Given I should validate "Sign-up with live checks" header on screen
    And I enter invalid username in signup page to validate "Use 3–20 letters, digits or underscores." error message on screen
      | invalidUsername        |
      | ab                     |
      | Username@123           |
      | @Username123           |
      | !Username@123          |
      | AlbertTheNewUser123456 |
    And I enter invalid password in signup page to validate password rules
      | invalidPassword | Rule1_AtLeastCharacters | Rule2_AtleastNumber | Rule3_UpperCase |
      | ab              | Not met:                | Not met:            | Not met:        |
      | password        | met:                    | Not met:            | Not met:        |
      | password123     | met:                    | met:                | Not met:        |
      | Psw@123         | Not met:                | met:                | met:            |
      | Password        | met:                    | Not met:            | met:            |
      | 123             | Not met:                | met:                | Not met:        |
      | PSW             | Not met:                | Not met:            | met:            |
      | Password@123    | met:                    | met:                | met:            |
    And I enter "invalidPsw" in "Confirm password" label field
    And I perform "Tab" keyboard action on screen
    And I should validate "Passwords do not match." text present on screen
    Then I should see "Sign up" button is "disabled"
