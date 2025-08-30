const nodemailer = require('nodemailer');

const sendEmail = async (option) => {
    //CREATE A TRANSPORTER that weill help in send email
    const transporter = nodemailer.createTransport({
        //host: process.env.EMAIL_HOST,
        //port: process.env.EMAIL_PORT,
        //auth: {
        //    user: process.env.EMAIL_USER,
        //    pass: process.env.EMAIL_PASSWORD
        //}d

//http://localhost:3000/resetpassword/016edae5a5a6134b177e402317984f5fccc442c34010ad250f167516ebb2ee7b

        service: "gmail",
        port: 4565,
        secure: true,
        logger: true,
        debug: true,
        secureConnection: false,
        auth: {
            user: "singhchitransh2005@gmail.com",
            pass: "yjfxaxeqxaklhehk"
        },

        tls: {
            rejectUnauthorized: true
        }
    });

    //var Osubject,Ohtml;
    //if(str == "signup"){
    //    Osubject = `Thank you for signing ${option.name}`;
    //    Ohtml=`
    //    <h1>Welcome to foodapp.com</h1>d



    //    Hope you have a good time!
    //    Here are your details-
    //    Name - ${option.name}
    //    Email - ${option.email}`
    //}
    //else if(str == "resetpassword"){dd

   
    //    Osubject = `reset password`;
    //    Ohtml = `<h1>foodapp.com</h1>
    //    Here is your link to reset your password !
    //    ${option.rese}`d




    //DEFINE EMAIL OPTIONS
    var emailOptions = {
        from: 'Cineflix support<support@cineflix.com>',
        to: option.email,//subject: Osubject
        subject: option.subject,
        text: option.message,
        //html: Ohtml
    }
    await transporter.sendMail(emailOptions);

}

module.exports = sendEmail;