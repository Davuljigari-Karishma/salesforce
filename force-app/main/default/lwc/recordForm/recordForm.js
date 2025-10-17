import { LightningElement, track } from 'lwc';
import object_name  from '@salesforce/schema/Student1__c';
import name_field from '@salesforce/schema/Student1__c.Name';
import email_field from '@salesforce/schema/Student1__c.Email__c';
import age_field from '@salesforce/schema/Student1__c.Age__c';

export default class RecordForm extends LightningElement {
    //ObjectName = object_name;
    object_name = object_name;
    @track fields = [name_field, email_field, age_field];
    recordId = "a0DgL00000DufuhUAB";

}