import { LightningElement, api } from 'lwc';
import student_object from '@salesforce/schema/Student1__c';
import name_field from '@salesforce/schema/Student1__c.Name';
import email_field from '@salesforce/schema/Student1__c.Email__c';

export default class RecordViewForm extends LightningElement {
    namefield = name_field;
    emailfield = email_field;
    objectApiName = student_object;
    @api recordId = "a0DgL00000BScaHUAT";

}