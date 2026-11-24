"use client"
import React, { useState } from 'react'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { Eye, EyeOff } from 'lucide-react'
import { useLocale } from 'next-intl'
import { Checkbox } from '../ui/checkbox'

function LoginForm() {
    const locale = useLocale();
    const [showPssword , setShowPassword] = useState(false);
    const [passwordLength, setpasswordLength] = useState(0);
  return (
   <form action="" className='w-full grid gap-3'>
                    <div className='grid gap-2'>
                        <Label htmlFor = "email">Eamil</Label>
                        <Input type='email' id='email' required name='email' />
                    </div>
                     <div className=' relative'>
                      <div className='grid gap-2 relative'>
                        <Label htmlFor = "password"> Password</Label>
                        <Input type={showPssword ? "text" : "password"} id='password' />
                    </div>

                    {/* <div className={`absolute top-7 ${locale == "en" ? "right-2" :" left-2"}`}>{showPssword ? <Eye size={18} onClick={()=> setShowPassword (!showPssword)}/> : <EyeOff size={18} onClick={()=> setShowPassword(!showPssword)}/>}</div> */}
                    </div>
                    <div className='flex w-full justify-between items-center'>
                        <div className='flex gap-1.5 text-xs'><Checkbox onClick={()=> setShowPassword(!showPssword)}/> Show Passowrd</div>
                        <div defaultValue={passwordLength}></div>
                    </div>
                    <Button type='submit'>Sign in </Button>
                </form>
  )
}

export default LoginForm
