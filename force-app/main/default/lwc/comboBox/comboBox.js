import { LightningElement,track } from 'lwc';
import getStudentDetails from '@salesforce/apex/StudentDetails.getStudentDetails';

export default class ComboBox extends LightningElement {
    @track value='';
    @track stuOptions = [];

    get options() {
        return this.stuOptions;
    }

    connectedCallback(){
        getStudentDetails()
        .then(result => {
            let arr=[];
            for(var i=0;i<result.length;i++) {
                arr.push({label:result[i].Name,value:result[i].Id})
            }
            this.stuOptions = arr;
        })
    }


    handleChange(event) {
        this.value = event.detail.value;
    }
}