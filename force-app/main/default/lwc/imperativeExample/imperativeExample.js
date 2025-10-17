import { LightningElement,track } from 'lwc';
import getAccounts from '@salesforce/apex/AccountFive.getAccountDetails';

export default class ImperativeExample extends LightningElement {
    @track accountDetails;

    handleClick() {
        getAccounts()
        .then(result => {
            this.accountDetails = result;
        })
        .catch(error => {
            console.log(error);
        });
    }

}