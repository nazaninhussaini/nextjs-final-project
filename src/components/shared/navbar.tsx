"use server";
import React from 'react'
import DropdownMenuShowTheme from './Dropdown-showtheme'
import LanguageChenger from './language-chenger'
import { Button } from '../ui/button'
import { LogIn } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { createClient } from '@/lib/utils/supabase/server'
import { getTranslations } from 'next-intl/server';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';

 async function NavebarPage() {
  const t = await getTranslations("navbar")
  const supabase = await createClient();
  const userInfo = await supabase.auth.getUser();
  return (
    <div className='w-full border-b z-50 fixed top-0 left-0 backdrop-blur-md border-gray-400 py-3 px-6 flex justify-between items-center'>
      <div className='text-xl font-bold text-shadow-2xl  text-amber-600'>{t("logo")}</div>
      <div className='flex items-center gap-3'>
        <DropdownMenuShowTheme/>
        <LanguageChenger/>
        {!userInfo &&(
        <Button variant="destructive" className="py-2 px-5 flex gap-1">
          <Link href="/signup" className='flex gap-1'> 
          {t("btn_login")}<LogIn size={18}/>
          </Link>
          </Button>)}
          {userInfo &&(
            <DropdownMenu>
              <DropdownMenuTrigger>{userInfo.data.user?.user_metadata.username}</DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>Logout</DropdownMenuItem>
                <DropdownMenuItem>Settings</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
      </div>
    </div>
  )
}

export default NavebarPage
