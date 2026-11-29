// "use server";
import { email, z } from "zod"

import { redirect } from "next/navigation";
import { createClient } from "../utils/supabase/server";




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
        };
    }
    
    else{
       const supabase = await createClient();
       const {data, error} = await supabase.auth.signUp({
        email:userInfo.data.email,
        password: userInfo.data.password,
        options:{
            data:{
                username : userInfo.data.username,
            }
        }
    }); 
      
    if(error){
        return{
            state: false,
            message : error.message
        }
    }
    if(!error){
        redirect("signup/confirm_email")
    }
    }
    

  
    return{
        state: false,
        message: ""
    }
}
 
// hive ce_flutter, hive ce
const usersignInSchema = z.object({
    email : z.string().min(10,"The email must be at latest 10 chars"),
    password : z.string().min(8,"The password must be at latest 8 chars"),
})

export async function SignInUser(_prevState: any, formData:FormData) {
    const info = usersignInSchema.safeParse({
        email : formData.get("email"),
        password: formData.get("password")
    })
    if(!info.success){
        return{
            state: false,
            message: "validation error",
            error : info.error.flatten().fieldErrors
        }
    }
    const supabase = await createClient();
    const {data, error} = await supabase.auth.signInWithPassword({
        email:info.data.email,
        password:info.data.password
    });
    if(error){
        return{
            state :false,
            message :error.message
        }
    }
    else{
        redirect("/dashbord")
    }

    return{ 
        state : true,
        message: "vaildation seccess"
    }
    
}