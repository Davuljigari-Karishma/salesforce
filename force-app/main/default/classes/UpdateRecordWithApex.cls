public with sharing class UpdateRecordWithApex {
    @AuraEnabled
    public static List<Account> UpdateRecordApex(String recordId,String accNames,String accIndustries) {
        List<Account> accList = new List<Account>();
        if(accNames != NULL) {
            Account acc = new Account();
            acc.Id = recordId;
            acc.Name = accNames;
            acc.Industry = accIndustries;
            accList.add(acc);
        }

        if(!accList.isEmpty()) {
            update accList;
            return accList;
        }
        return NULL;
    }
}