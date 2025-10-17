import { LightningElement, api } from 'lwc';

export default class Child extends LightningElement {
    @api childMessage = "Salesforce is awesome";

    @api handleClickk() {
        this.childMessage = "Salesforce Salesforce Salesforce";
    }
}