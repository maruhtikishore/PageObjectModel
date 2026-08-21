@E2E

Feature: Validate in Test automation website
  @Register
  Scenario: Ecommerce site
    Given I launch the chrome broswer
    When  I Navigate to the url
    Then  Assert Title and URL and took Screenshot
    Then  Click on the Register Button

  @Registerhooks
  Scenario: Ecommerce site
    #Given I launch the chrome broswer
    Given  I Navigate to the url
    Then  Assert Title and URL and took Screenshot
    Then  Click on the Register Button

  @RegisterPOM
  Scenario: Registration usin POM
    When  I Naviagte to the URL.
    Then  Assert Title and URL and took Screenshot
    Then  Click on the Register Button