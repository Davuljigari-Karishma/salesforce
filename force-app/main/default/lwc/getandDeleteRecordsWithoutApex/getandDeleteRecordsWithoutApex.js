import { LightningElement,wire } from 'lwc';
import { getRecord,deleteRecord } from 'lightning/uiRecordApi';
import name_field from '@salesforce/schema/Account.Name';
import phone_field from '@salesforce/schema/Account.Phone';
import industry_field from '@salesforce/schema/Account.Industry';
import owner_field from '@salesforce/schema/Account.Owner.Name';

const FIELDS = [name_field,phone_field,industry_field,owner_field];

export default class GetandDeleteRecordsWithoutApex extends LightningElement {
    accountDetails;
    accountName;
    phone;
    industry;
    owner;
    recordId;

    @wire(getRecord,{recordId:'001gL00000RfB3EQAV',fields:FIELDS})
    wiredAccount({error,data}) {
        if(error) {
            console.error("Error:"+JSON.stringify(error));
        }
        else if(data) {
            this.accountDetails = data;
            this.recordId = this.accountDetails.id;
            this.accountName = this.accountDetails.fields.Name.value;
            this.phone = this.accountDetails.fields.Phone.value;
            this.industry = this.accountDetails.fields.Industry.value;
            this.owner = this.accountDetails.fields.Owner.displayValue;
        }
    }

    handleDelete(){
        deleteRecord(this.recordId)
        .then(result => {
            window.alert("Record Deleted Successfully")
        })
        .catch(error => {
            console.error("Error:"+JSON.stringify(error));
        })
    }


}