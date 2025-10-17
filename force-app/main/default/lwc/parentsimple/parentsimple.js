import { LightningElement } from 'lwc';

export default class Parentsimple extends LightningElement {

    handleClick() {
        this.template.querySelector('c-childsimple').changeMessage('Message from Parent!');
    }

}