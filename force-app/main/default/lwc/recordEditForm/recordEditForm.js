import { LightningElement } from 'lwc';
import object_name from '@salesforce/schema/Account';
import acc_name from '@salesforce/schema/Account.Name';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class RecordEditForm extends LightningElement {
    objectApiName = object_name;
    accName = acc_name;
    AccountId = "Account Id will be diaplay after creating the record";

    onsuccess(event) {
        this.AccountId = event.detail.id;
        const events = new ShowToastEvent({
            title: 'Success',
            message: 'Record Updated Successfully',
            variant: 'success'
        });
        this.dispatchEvent(events);
        
    }
}