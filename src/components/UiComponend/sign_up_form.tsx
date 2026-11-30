"use client"
import React, { useActionState, useState } from 'react'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useLocale, useTranslations } from 'next-intl'
import { Eye, EyeOff } from 'lucide-react'
import { userRegister } from '@/lib/actions/auth.action'
import { Checkbox } from '../ui/checkbox'


function SignUpForm() {
    const [show, setShow] = useState(false);
    const t = useTranslations("signup");
    
    const [data,action, isPending] = useActionState(userRegister,{
        
        state : false,
        message: "",
    })
   const locale =  useLocale();
  return (
    <form action={action} className='w-full grid-cols-2  items-center grid gap-3'>
                    <div className='grid gap-2'>
                        <Label htmlFor = "username">{t("labels.username")}</Label>
                        <Input type='text' id='username' required name='username' placeholder={t("placeholder.username")} />
                        {data.errors?.username&& (
                            <p className='text-sm text-red-500'>{data.errors.username[0]}</p>
                        )}
                    </div>
                    {/* <div className='grid gap-2'>
                        <Label htmlFor = "last_name">{t("labels.last_name")}</Label>
                        <Input type='text' id='last_name' placeholder={t("placeholder.last_name")} required name='last_name' />
                    </div>
                   
                    <div className='grid gap-2'>
                        <Label htmlFor = "first_name">{t("labels.first_name")}</Label>
                        <Input type='text' id='first_name' placeholder={t("placeholder.first_name")} required name='first_name' />
                    </div> */}
                    <div className='grid gap-2'>
                        <Label htmlFor = "email">{t("labels.email")}</Label>
                        <Input type='email' id='email' placeholder={t("placeholder.email")} required name='email' />
                      {data.errors?.email&& (
                            <p className='text-sm text-red-500'>{data.errors.email[0]}</p>
                        )}
                    </div>
                    {/* <div className='grid gap-2'>
                        <Label htmlFor = "phone_number">{t("labels.phone_number")}</Label>
                        <Input type='phone_number' id='phone_number' placeholder={t("placeholder.phone_number")} required name='phone_number' />
                    </div>
                    <div className='grid gap-2'>
                        <Label htmlFor = "address">{t("labels.adderss")}</Label>
                        <Input type='address' id='address'placeholder={t("placeholder.address")} required name='address' />
                    </div> */}
                      <div className=' relative space-y-2'>
                      <div className='grid gap-2 relative'>
                        <Label htmlFor = "password">{t("labels.password")}</Label>
                        <Input type={show ? "text" : "password"} placeholder={t("placeholder.password")} id='password' required name='password' />
                      {data.errors?.password&& (
                            <p className='text-sm text-red-500'>{data.errors.password[0]}</p>
                        )}
                    </div>
                    {/* <div className={`absolute top-7 ${locale == "en" ? "right-2" :" left-2"}`}>{show ? <Eye size={18} onClick={()=> setShow (!show)}/> : <EyeOff size={18} onClick={()=> setShow(!show)}/>}</div> */}
                     <div className='flex w-full mb-2 justify-between items-center'>
                        <div className='flex gap-1.5 text-xs'><Checkbox onClick={()=> setShow(!show)}/> Show Passowrd</div>
                        <div></div>
                    </div>
                    </div>
                    <Button disabled= {isPending} type='submit' className="mt-auto mb-auto">{t("placeholder.create_acount")}</Button>

                </form>
  )
}

export default SignUpForm
