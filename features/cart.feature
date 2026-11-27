Feature: Cart page core functionality
  As a customer
  I want to review and manage my cart
  So that I can place an order confidently

  @sanity @regression
  Scenario: Empty cart displays its state and returns to Shopping
    Given I am signed in on the Scripted QA home page
    When I open the Cart page
    Then the Cart page displays its empty state
    When I return to Shopping from the Cart
    Then the browser path is "/shopping"
    And at least one product is available in the catalog

  @regression
  Scenario: Cart item prices and grand total are correct
    Given I am signed in on the Scripted QA home page
    When I add "Apple" and "Mango" to the cart
    And I open Checkout Items
    Then the bill lists these products:
      | product | unit price | quantity | line total |
      | Apple   | $2.20      | x1       | $2.20      |
      | Mango   | $1.00      | x1       | $1.00      |
    And the cart grand total is "$3.20"
    And the cart management controls are available

  @regression
  Scenario: Clearing the cart restores the empty state
    Given I am signed in on the Scripted QA home page
    When I add "Apple" and "Mango" to the cart
    And I open Checkout Items
    Then the bill lists these products:
      | product | unit price | quantity | line total |
      | Apple   | $2.20      | x1       | $2.20      |
      | Mango   | $1.00      | x1       | $1.00      |
    And the cart grand total is "$3.20"
    When I clear the cart
    Then the Cart page displays its empty state

  @sanity @regression
  Scenario: Placing an order displays a success confirmation
    Given I am signed in on the Scripted QA home page
    When I add "Apple" to the cart
    And I open Checkout Items
    Then the bill lists these products:
      | product | unit price | quantity | line total |
      | Apple   | $2.20      | x1       | $2.20      |
    And the cart grand total is "$2.20"
    And the Place Order control is enabled
    When I place the order
    Then the order confirmation is displayed
    When I return to Shopping from the Cart
    Then the browser path is "/shopping"
    And at least one product is available in the catalog
