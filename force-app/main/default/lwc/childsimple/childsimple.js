import { LightningElement,api } from 'lwc';

export default class Childsimple extends LightningElement {

    // @api message;

    message='';;

    @api
    changeMessage(msg) {
        this.message = msg;
    }

}