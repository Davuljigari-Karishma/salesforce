import { LightningElement } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';

export default class NavMixin1 extends NavigationMixin(LightningElement) {
    handleClick() {

        //Navigate to Account home page
        // this[NavigationMixin.Navigate]({
        //     type: 'standard__objectPage',
        //     attributes: {
        //         objectApiName: 'Account',
        //         actionName: 'home'
        //     },
        // })


        //Navigate to Account recent filter
        // this[NavigationMixin.Navigate]({
        //     type: 'standard__objectPage',
        //     attributes: {
        //         objectApiName: 'Account',
        //         actionName: 'list'
        //     },
        //     state: {
        //         filterName: 'Recent'
        //     }
        // })

        //Create an new account
        // this[NavigationMixin.Navigate]({
        //     type :'standard__objectPage',
        //     attributes: {
        //         objectApiName: 'Account',
        //         actionName: 'new'
        //     }
        // })

        //Navigate to the particular record page

        // this[NavigationMixin.Navigate]({
        //     type: 'standard__recordPage',
        //     attributes: {
        //         recordId:"001gL00000H7dUJQAZ",
        //         objectApiName: 'Account',
        //         actionName: 'view'
        //     }
        
        // })

        //open the particular record in a edit mode as a popup
        // this[NavigationMixin.Navigate]({
        //     type: 'standard__recordPage',
        //     attributes: {
        //         recordId:"001gL00000H7dUJQAZ",
        //         objectApiName: 'Account',
        //         actionName: 'edit'
        //     }
        
        // })

        //Navigate to any url
        this[NavigationMixin.Navigate]({
            type: 'standard__webPage',
            attributes: {
                url: 'https://www.google.com'
            }
        })

    }
}