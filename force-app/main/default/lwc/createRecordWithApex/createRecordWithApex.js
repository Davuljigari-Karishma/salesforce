import { LightningElement } from 'lwc';
import createAccount from '@salesforce/apex/CreateRecordWithApex.createAccount';


export default class CreateRecordWithApex extends LightningElement {
    recordId;
    accName;
    accIndustry;

    handleNameChange(event) {
        this.accName = event.target.value;
    }

    handleIndustryChange(event) {
        this.accIndustry = event.target.value;
    }

    handleClick() {
        createAccount({accNames:this.accName,Industries:this.accIndustry})
        .then(result => {
            console.log("result:"+JSON.stringify(result))
            this.recordId = result[0].Id;
        })
        .catch(error => {
            console.log(JSON.stringify(error));
        })
    }
}