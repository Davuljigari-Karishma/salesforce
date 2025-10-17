public with sharing class AccountFive {

    @AuraEnabled(cacheable=true)
    public static List<Account> getAccountDetails() {
        List<Account> accList = [Select Id,Name,Industry from Account LIMIT 5];
        return accList;
    }

}