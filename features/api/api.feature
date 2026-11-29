@api
Feature: Meter API

  Background:
    Given the meter API is available

  @REQ-01
  Scenario: Seeded meters are listed
    When I request the list of meters
    Then the response status is 200
    And the meter list contains meter "MTR-1001" for customer "CUS-1001" with reading 1250 and status "active"

  @REQ-02
  Scenario: Get a single meter by ID
    When I request meter "MTR-1001"
    Then the response status is 200
    And the response is meter "MTR-1001" for customer "CUS-1001" with reading 1250 and status "active"

  @REQ-03
  Scenario: Create a meter for an existing customer
    When I create a meter for customer "CUS-1002" with reading 932
    Then the response status is 201
    And the response has a new meter ID
    And the response is for customer "CUS-1002" with reading 932 and status "active"

  @REQ-03
  Scenario: A created meter can be retrieved
    Given I have created a meter for customer "CUS-1002" with reading 500
    When I request the created meter
    Then the response status is 200
    And the response is for customer "CUS-1002" with reading 500 and status "active"

  @REQ-04
  Scenario Outline: Reject a meter with <case>
    When I create a meter with payload '<payload>'
    Then the response status is 400
    And the response has an error message

    Examples:
      | case                  | payload                                    |
      | a negative reading    | {"customerId":"CUS-1001","reading":-1}     |
      | a non-numeric reading | {"customerId":"CUS-1001","reading":"abc"}  |
      | a missing reading     | {"customerId":"CUS-1001"}                  |
      | a missing customer ID | {"reading":100}                            |

  @REQ-05
  Scenario: Unknown meter returns not found
    When I request meter "does-not-exist"
    Then the response status is 404