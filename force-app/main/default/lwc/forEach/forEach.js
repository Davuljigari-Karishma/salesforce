import { LightningElement, track, wire} from 'lwc';
import getStudentDetails from '@salesforce/apex/forEachStudentDetails.getStudentDetails';

export default class ForEach extends LightningElement {

    @wire(getStudentDetails)
    students;

    
}