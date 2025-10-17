import { LightningElement, track } from 'lwc';

export default class ConditionalLwc extends LightningElement {
    @track buttonChange = 'Show';
    @track myTitle = 'Salesforce Noob';
    @track cardVisible = false;

    handleChange(event) {
        const label = event.target.label;

        if(label === 'Show') {
            this.buttonChange = 'Hide';
            this.cardVisible = true;

        }
        else if(label === 'Hide') {
            this.buttonChange = 'Show';
            this.cardVisible = false;
        }
    }

}