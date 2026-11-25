"use server";
import z, { any } from "zod"
import { createClient } from "../supbase/server";


 const RegisterSchema = z.object({
    username:z.string().min(3, "User Name must be at least 3 chars"),
    email : z.string().min(10, "Email must be at least 10 chars"),
    password : z.string().min(8, "Password length must be at least 8 chars"),
 })
export async function userRegister(_prevState: any, formData : FormData) {

    const userInfo = RegisterSchema.safeParse({
        username : formData.get("username"),
        password : formData.get("password"),
        email: formData.get("email")
    });
    if(!userInfo.success){
        return{
            state : false,
            message :"validation error",
            errors: userInfo.error.flatten().fieldErrors,
        }
    }
    
    else{
       const supabase = await createClient();
       const data = (await supabase).auth.signUp({
        email:userInfo.data.email,password: userInfo.data.password},)
    
    }

  
    return{
        state: false,
        message: ""
    }
}