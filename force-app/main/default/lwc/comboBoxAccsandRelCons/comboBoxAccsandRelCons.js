import { LightningElement, track } from 'lwc';
import getAccountDetails from '@salesforce/apex/FetchAccAndCon.getAccountDetails';
import getContactDetails from '@salesforce/apex/FetchAccAndCon.getContactDetails';

const columns = [
    {label:'Contact Name',fieldName:'Name'},
    {label:'Contact Email',fieldName:'Email'}
];

export default class ComboBoxAccsandRelCons extends LightningElement {
    @track value = '';
    @track accOptions = [];
    @track cardVisible = false;
    @track data=[];
    @track columns = columns;

    get options() {
        return this.accOptions;
    }

    connectedCallback() {
        getAccountDetails()
        .then(result => {
            let arr = [];
            for(var i=0;i<result.length;i++) {
                arr.push({label:result[i].Name,value:result[i].Id})
            }
            this.accOptions = arr;
        })
     
    }

    handleAccChange(event) {
        this.cardVisible = true;
        this.value = event.detail.value;
        //window.alert(JSON.stringify(this.value));

        getContactDetails({accId : this.value})
        .then(result => {
            this.data = result;
        })
        .catch(error => {
            window.alert('Error Occured');
        })
    }
}