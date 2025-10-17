import { LightningElement, api } from 'lwc';
import object_name from '@salesforce/schema/Account';
import acc_name from '@salesforce/schema/Account.Name';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class RecordEditForm1 extends LightningElement {
    objectApiName = object_name;
    accName = acc_name;
    @api 
    recordId;
    connectedCallback() {
       
        console.log('recordId:'+this.recordId);
    }

    
   
  
    onsuccess(event) {
         
        console.log('recordId:'+this.recordId);
        const events = new ShowToastEvent({
            title: 'Success',
            message: 'Record Updated Successfully',
            variant: 'success'
        });
        this.dispatchEvent(events); 
        
    }
}