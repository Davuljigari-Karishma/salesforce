import { LightningElement, track } from 'lwc';

export default class Track extends LightningElement {
    @track fullname = {firstname:"", lastname:""};

    handleChange(event) {
        this.field = event.target.name;

        if(this.field === "firstName") {
            this.fullname.firstName = event.target.value;
        }
        else if(this.field === "lastName") {
            this.fullname.lastName = event.target.value;
        }
    }

}