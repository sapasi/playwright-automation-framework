Feature: To validate keyboard event on playground site
  Feature Description: Typing, moving focus, shortcuts and held keys: everything a keyboard user does.

  Scenario: To validate keyboard event for Focus and Tab order
    Given I launch playwright-playground url
    When I click on "Keyboard Actions" link from navigation tab
    And I should validate "Keyboard Actions" header on screen
    And I should validate "Typing, moving focus, shortcuts and held keys: everything a keyboard user does." text present on screen
    Then I complete Focus and Tab order portion via keyboard events

  Scenario: To validate mouse event in Select files section
    Given I launch playwright-playground url
    When I click on "Mouse Actions" link from navigation tab
    And I should validate "Mouse Actions" header on screen
    And I should validate "Modifier clicks, clicking at a position, drawing, scrolling the wheel and dragging a slider: the low-level mouse API." text present on screen
    Then I perform select or deselect file operation

  Scenario: To validate Zoom with the wheel in Zoomin section
    Given I launch playwright-playground url
    When I click on "Mouse Actions" link from navigation tab
    And I should validate "Zoom with the wheel" header on screen
    And I should validate "Scroll up over the box to zoom in, down to zoom out (50–200%)." text present on screen
    Then I perform zoomin and zoomout operation in file Zoom with the wheel

  Scenario: To validate drag operation on volume slider
    Given I launch playwright-playground url
    When I click on "Mouse Actions" link from navigation tab
    And I should validate "Volume slider" header on screen
    And I should validate "Drag the handle. The value snaps to steps of 10." text present on screen
    Then I perform drag operation on volume slider

  Scenario: To validate Drag & Drop functionality
    Given I launch playwright-playground url
    When I click on "Drag & Drop" link from navigation tab
    And I should validate "Drag & Drop" header on screen
    And I should validate "The browser's built-in drag and drop, a sortable list like the ones drag libraries build, and a Kanban board." text present on screen
    When I should validate "Built-in drag and drop" header on screen
    Then I perform built-in drag operation
    And I should validate "Sortable list" header on screen
    And I perform Sortable list drag operation
