import { LightningElement, track } from 'lwc';
import getStudentDetails from '@salesforce/apex/Imperative.ImperativeMethod';

const columns = [
    {label:'Id',fieldName:'Id'},
    {label:'Name',fieldName:'Name'},
    {label:'Email',fieldName:'Email__c'}
];

export default class ImperativeApex extends LightningElement {

    @track columns = columns;
    @track data=[];

    
    connectedCallback(){
        getStudentDetails()
        .then(result => {
            this.data = result;
        })
        .catch(error => {
            console.log('Error Occured');
        })
    }
}