import { LightningElement } from 'lwc';
import { updateRecord } from 'lightning/uiRecordApi';
import id_field from '@salesforce/schema/Student1__c.Id';
import name_field from '@salesforce/schema/Student1__c.Name';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class UpdateRecordWithoutUsingApex extends LightningElement {
    recordId;
    name='';

    handleIdChange(event) {
        this.recordId = event.target.value;
    }

    handleNameChange(event) {
        this.name = event.target.value;
    }

    handleClick() {
        const fields = {};
        fields[id_field.fieldApiName] = this.recordId;
        fields[name_field.fieldApiName] = this.name;

        const recordInput = {fields};

        updateRecord(recordInput) 
        .then(result => {
            const event = new ShowToastEvent({
                title: 'Success',
                message: 'Record Updated Successfully',
                variant: 'success'
            });
            this.dispatchEvent(event);
        })
        .catch(error => {
            console.log('Error is ' + error);
        })
    }
}