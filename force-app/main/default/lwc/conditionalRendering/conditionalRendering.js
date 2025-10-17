import { LightningElement, track } from 'lwc';

export default class ConditionalRendering extends LightningElement {
    @track buttonChange = 'Button 3';
    @track property1 = false;
    @track property2 = false;

    handleChange(event) {
        const label = event.target.label;

        if(this.property1 === true) {
            this.property1 = false;
            this.buttonChange =  'Button 3';
        }
        else {
            this.property1 = true;
            this.buttonChange = 'Button 1';        
        }
    }
}