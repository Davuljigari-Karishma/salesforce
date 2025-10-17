import { LightningElement ,track} from 'lwc';
import { createRecord } from 'lightning/uiRecordApi';
import object_name from '@salesforce/schema/Student1__c';
import name_field from '@salesforce/schema/Student1__c.Name';

export default class CreateRecordWithoutApex extends LightningElement {
    @track recordId;
    name='';

    handleChange(event) {
        this.name = event.target.value;
    }

    handleClick() {
        const fields = {};
        fields[name_field.fieldApiName] = this.name;

        const recordInput = { apiName: object_name.objectApiName, fields };

        createRecord(recordInput)
        .then (result => {
            this.recordId = result.id;
            console.log('Record Id is ' + this.recordId);
        })
        .catch(error => {
            console.log('Error is ' + error);
        });
    }
}