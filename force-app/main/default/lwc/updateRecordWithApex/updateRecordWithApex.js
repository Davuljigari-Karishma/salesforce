import { LightningElement,api } from 'lwc';
import UpdateRecordApex from '@salesforce/apex/UpdateRecordWithApex.UpdateRecordApex';

export default class UpdateRecordWithApex extends LightningElement {
    recordName;
    recordIndustry; 
    @api recordId;

    handleNameChange(event) {
        this.recordName = event.target.value;
    }
    
    handleIndustryChange(event) {
        this.recordIndustry = event.target.value;
    }

    handleClick() {
        UpdateRecordApex({recordId:this.recordId,accNames:this.recordName,accIndustries:this.recordIndustry})
        .then(result => {
            console.log("result:"+JSON.stringify(result));
        })
        .catch(error => {
            console.log(error);
        })
    }


}