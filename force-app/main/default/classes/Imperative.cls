public with sharing class Imperative {
    @AuraEnabled(cacheable=true)
    public static List<Student1__c> ImperativeMethod() {
        List<Student1__c> studentList  = [Select Id,Name,Email__c from Student1__c];
        return studentList;
    }
}