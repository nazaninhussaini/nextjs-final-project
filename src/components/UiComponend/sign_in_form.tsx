"use client"
import React, { useActionState, useState } from 'react'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { Eye, EyeOff } from 'lucide-react'
import { useLocale } from 'next-intl'
import { Checkbox } from '../ui/checkbox'
import { SignInUser } from '@/lib/actions/auth.action'

function LoginForm() {
    const locale = useLocale();
    const [showPssword , setShowPassword] = useState(false);
    const [passwordLength, setpasswordLength] = useState(0);

    const [data, action , ispendeing] = useActionState(SignInUser,{
        state: false,
        message:""
    })
  return (
   <form action={action} className='w-full grid gap-3'>
                    <div className='grid gap-2'>
                        <Label htmlFor = "email">Eamil</Label>
                        <Input type='email' id='email' required name='email' />
                    </div>
                     <div className=' relative'>
                      <div className='grid gap-2 relative'>
                        <Label htmlFor = "password"> Password</Label>
                        <Input type={showPssword ? "text" : "password"} id='password' />
                    </div>

                    </div>
                    <div className='flex w-full justify-between items-center'>
                        <div className='flex gap-1.5 text-xs'><Checkbox onClick={()=> setShowPassword(!showPssword)}/> Show Passowrd</div>
                        <div></div>
                    </div>
                    <Button disabled= {ispendeing} type='submit'>Sign in </Button>
                    {data.message.length > 0 &&(
                        <p className='text-red-500 text-sm'>{data.message}</p>
                    )}
                </form>
  )
}

export default LoginForm
