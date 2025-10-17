import { LightningElement, wire, track } from 'lwc';
import  getStudentDetails from '@salesforce/apex/StudentDetails.getStudentDetails';

const columnss = [
    {label:'Name', fieldName:'Name'},
    {label:'Email', fieldName:'Email__c'},
];

export default class WireDatatable extends LightningElement {
    @track columns = columnss;

    @track data;

    @wire(getStudentDetails)
    studentDetails({data,error}) {
        if(data) {
            this.data = data;
        }
        else if(error) {
            console.log('No Data Found');
        }
    }
}