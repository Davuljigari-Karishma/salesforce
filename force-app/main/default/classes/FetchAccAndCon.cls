public with sharing class FetchAccAndCon {

    @auraEnabled(cacheable=true)
    public static List<Account> getAccountDetails() {
        List<Account> accList = [Select Id,Name from Account];
        return accList;
    }

    @auraEnabled(cacheable=true)
    public static List<Contact> getContactDetails(String accId)  {
        List<Contact> conList = [Select Id,Name,Email from Contact where AccountId =: accId];
        return conList;
    }
}