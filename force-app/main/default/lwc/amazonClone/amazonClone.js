import { LightningElement } from 'lwc';
import LoginUser from '@salesforce/apex/LoginUser.login';

export default class AmazonClone extends LightningElement {

    email;
    password;

    handleUserName(event){
        this.email = event.target.value;
    }

    handlePasswordChange(event){
        this.password = event.target.value;
    }

    handleLogin(){
        console.log('Email== '+this.email);
        console.log('Password== '+this.password);

        if(this.email != null && this.password != null){
            LoginUser({username: this.email, password: this.password})
            .then((result)=>{
                console.log('Result is== ' +result);
            })
            .catch((error) =>{
                console.log('error== ' +error);
            })
        }
    }
}