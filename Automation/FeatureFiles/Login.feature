Feature: Verify e-commerce playgroun login function

    @login
    Scenario: Validate e-commerce playgroun login function
        Given I launch the chrome broswer
        When I navigate to ecommerce test website
        Then I enter username
        Then I enter password
        Then I click login button

    @LoginHooks
    Scenario: Validate e-commerce playgroun login function
        #Given I launch the chrome broswer
        Given I navigate to ecommerce test website
        Then I enter username
        Then I enter password
        Then I click login button

    @POM
     Scenario: Validate e-commerce playgroun login function
        #Given I launch the chrome broswer
        Given I navigate to ecommerce test website
        Then I enter username
        Then I enter password
        Then I click login button

