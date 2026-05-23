import Mailgen from "mailgen";
import nodemailer from "nodemailer";

const sendEmail = async (opitions)=>{
    const mailGenerator = new Mailgen({
        theme: "default",
        product:{
            name:"Task Manager",
            link:"https://taskmanagelink.com"
        },
    });

    const emailTextual=mailGenerator.generatePlaintext(opitions.mailgenContent);

    const emailHtml=mailGenerator.generate(opitions.mailgenContent);

    const transporter = nodemailer.createTransport({
           host: process.env.MAILTRAP_SMTP_HOST,
           port:process.env.MAILTRAP_SMTP_PORT,
           auth:{
            user:process.env.MAILTRAP_SMTP_USER,
            pass:process.env.MAILTRAP_SMTP_PASS,
           }
    });

    const mail={
        from:"mail.taskmanager@example.com",
        to:opitions.email,
        subject:opitions.subject,
        text:emailTextual,
        html:emailHtml
    }

    try{
        await transporter.sendMail(mail)
    }
    catch(error)
    { 
        console.error("Email service failed siliently, Make sure that you have provided your MAILTRAP credentials in the .env file");
        console.error("Error",error);

    }
}


const emailVerificationMailgenContent=(username,verificationUrl)=>{
    return{
        body:{
            intro:"Welcome to our App! we're excited to have you on Board.",
            action:
            { 
                instructions:"To verify your Email please click on the following button",
                button:{
                    color:"#1aae5aff",
                    text:"Verify your email",
                    link:verificationUrl,
                }

            },
            outro:
            "Need help, or have questions? Just reply to this email, we'd love to help",
        },
    };
};



const forgotPasswordMailgenContent=(username,passwordResetUrl)=>{
    return{
        body:{
            intro:"We got a request to reset the password of your account",
            action:
            { 
                instructions:"To reset the the password please click on the following button ",
                button:{
                    color:"#1aae5aff",
                    text:passwordResetUrl,
                }

            },
            outro:
            "Need help, or have questions? Just reply to this email, we'd love to help",
        },
    };
};


export {
    emailVerificationMailgenContent , forgotPasswordMailgenContent , sendEmail
};