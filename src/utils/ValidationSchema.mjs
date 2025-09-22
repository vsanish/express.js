export const createUserValidationSchema = {
    user_name:{
        notEmpty:{
            errorMessage : "User name must not be Null"
        },
        isLength:{
            options:{min:3, max:12},
            errorMessage:"User name length must btw 3 to 12"
        },
        // isString:{
        //     errorMessage:"User name must be in String"
        // }
    },
    password:{
        notEmpty:{
            errorMessage:"password must be not null"
        },
        // isInt: {
        //     errorMessage: "Age must be a number"
        // }
    }



}