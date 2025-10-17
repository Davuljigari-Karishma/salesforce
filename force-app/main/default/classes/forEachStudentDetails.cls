public with sharing class forEachStudentDetails {
    @AuraEnabled(cacheable=true)
    public static List<Student1__c> getStudentDetails() {
        List<Student1__c> studentList  = [Select Id,Name,Email__c from Student1__c];
        return studentList;
    }
}