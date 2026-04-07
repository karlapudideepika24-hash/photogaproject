Feature: Photo Gallery Functionality

  Scenario: User signs in successfully
    Given user goes to sign up with valid credentials
    When user navigates to sign in page
    And user signs in with valid credentials
    Then user went to home page
