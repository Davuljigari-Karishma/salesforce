public with sharing class CreateRecordWithApex {
    @AuraEnabled
    public static List<Account> createAccount(String accNames,String Industries) {
        List<Account> accList = new List<Account>();
        if(accNames != NULL) {
            Account acc = new Account();
            acc.Name = accNames;
            acc.Industry = Industries;
            accList.add(acc);
            
        }
        if(!accList.isEmpty()) {
            insert accList;
            return accList;
        }

        return NULL;

        
    }
}