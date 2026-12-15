@basicElement
Feature: Perform Action on Basic UI Element
  Feature Description : This Feature covers actions and validation on UI component
  such as Buttons, Inputs, Checkbox, radio, dropdown ect.

  Background: Navigate and Validate the Page content
    Given I launch playwright-playground url
    When I click on "Buttons" link from navigation tab
    And I should validate "Buttons" header on screen
    And I should validate "Different button types and states for testing." text present on screen

  Scenario: To validate action on Basic Buttons
    And I should validate below elements on screen:
      | ElementName                                 | Role    | State    |
      | Basic buttons                               | heading | visible  |
      | Normal left clicks. One button is disabled. | text    | visible  |
      | Click me                                    | button  | enabled  |
      | Primary action                              | button  | enabled  |
      | Disabled button                             | button  | disabled |
    When I click on "Click me" button
    And I should validate "Button clicked" result status present on screen
    And I click on "Primary action" button
    And I should validate "Primary button clicked" result status present on screen
    Then I should validate "Disabled button" button is present on screen as "disabled" state

  Scenario: To validate Double and right click action on Buttons
    Then I should validate below elements on screen:
      | ElementName                          | Role    | State   |
      | Double and right click               | heading | visible |
      | These buttons ignore a normal click. | text    | visible |
      | Double click me                      | button  | enabled |
      | Right click me                       | button  | enabled |
    When I click on "Double click me" button 2 times with "left" mouse option
    Then I should validate "Double click detected" result status present on screen
    And I click on "Right click me" button 1 times with "right" mouse option
    And I should validate "Right click detected" result status present on screen
