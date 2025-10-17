import { LightningElement ,wire} from 'lwc';
import getAccounts from '@salesforce/apex/AccountFive.getAccountDetails';

export default class WireExample extends LightningElement {

    accountDetails;

    @wire(getAccounts)
    wiredAccounts({data,error}) {
        if(data) {
            this.accountDetails = data;
        }
        else if(error) {
            console.log(error);
        } 
    }
}