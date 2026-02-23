global with sharing class LoginUser {

    @AuraEnabled
    public static string login(String username, String password) {
        String homeURL = '	https://raviportfolio-dev-ed.develop.my.site.com/amazon/s';
        ApexPages.PageReference pageRef = Site.login(username, password, homeURL);
        return pageRef.getUrl();
    }
}