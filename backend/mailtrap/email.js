// import 

import { VERIFICATION_EMAIL_TEMPLATE,PASSWORD_RESET_REQUEST_TEMPLATE } from "./emailtemplates.js";
import { mailTrapClient, sender } from "./mailTrap.config.js";

export const sendVerificationEmail = async (email, verificationToken) => {

    const recipients = [
        {
            email: email,
        }
    ];
    try {
        const response= await mailTrapClient.send({
            from: sender,
            to: recipients,
            subject: "Verify your email",
            html: VERIFICATION_EMAIL_TEMPLATE.replace("{verificationCode}", verificationToken),
            category: "Email Verification"
           })

           console.log("Email sent sucessfully",response)

    } catch (error) {
        console.error(`Error sending verification`,error);
    
        throw new Error(`Error sending verification email: ${error}`);
    }
}


export const sendWelcomeMail= async (email,name) => {
    const recipients=[
        {
            email:email,
        }
    ];

    try {
        const response= await mailTrapClient.send({
            from: sender,
            to: recipients,
            template_uuid: "053f120c-f2e3-4ea2-b296-d56cb9e8a07f",
            template_variables: {
              "name": name,
            }
        })
    } catch (error) {
        console.error(`Error sending welcome mail`,error);
    
        throw new Error(`Error sending welcome mail : ${error}`);
    }


    
}

export const sendPasswordResetMail=async (email,resetUrl)=>{
    const recipients = [
        {
            email: email,
        }
    ];
    try {
        const response= await mailTrapClient.send({
            from: sender,
            to: recipients,
            subject: "Password reset mail",
            html:PASSWORD_RESET_REQUEST_TEMPLATE.replace("{resetURL}", resetUrl),
            category: "Password Reset"
           })

           console.log("Email sent sucessfully",response)

    } catch (error) {
        console.error(`Error sending password reset mail`,error);
    
        throw new Error(`Error sending verification email: ${error}`);
    }
}

export const sendPasswordResetSucessfullmail= async (email)=>{

 const recipients = [
        {
            email: email,
        }
    ];
    try {
        const response= await mailTrapClient.send({
            from: sender,
            to: recipients,
            subject: "Password reset successful mail",
            html:PASSWORD_RESET_SUCCESS_TEMPLATE,
            category: "Password Reset Sucessful"
           })

           console.log("Email sent sucessfully",response)

    } catch (error) {
        console.error(`Error sending password reset sucessfull mail`,error);
    
        throw new Error(`Error sending password reset sucessfull mail: ${error}`);
    }
}