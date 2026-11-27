Feature: Shopping navigation from the home page
  As an authenticated user
  I want to open the Shopping area from Categories
  So that I can access the product catalog

  Background:
    Given I am signed in on the Scripted QA home page

  Scenario Outline: Shopping tab is visible and opens the Shopping page
    Then the Categories navigation contains a visible and enabled "<navigation item>" link
    When I select the "<navigation item>" link in Categories
    Then the browser path is "<destination path>"
    And the page heading "<page heading>" is visible
    And at least one product is available in the catalog
    And the "<navigation item>" navigation item remains visible

    Examples:
      | navigation item | destination path | page heading |
      | Shopping        | /shopping        | Products     |
