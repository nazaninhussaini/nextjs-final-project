
import {Card , CardHeader, CardContent,CardTitle,CardDescription} from "@/components/ui/card";

import Link from 'next/link';
import SignUpForm from '@/components/UiComponend/sign_up_form';
import { useTranslations } from 'next-intl';

function page() {
    const t = useTranslations("signup");
  return (
    <div className='lg:w-7/12 md:w-6/12 w-full h-screen mx-auto flex items-center justify-center'>
        <Card className='  w-full'>
            <CardHeader>
                <CardTitle className ="text-3xl font-semibold">{t("labels.title")}</CardTitle>
                <CardDescription>{t("labels.description")}</CardDescription>
            </CardHeader>
            <CardContent>
                <SignUpForm/>
                <div>
                    <Link href="signin" className='hover:cursor-pointer mt-5 hover:text-gray-500' >
                    {t("labels.account")}</Link>
                </div>
                <div className=' mt-2 w-full grid gap-2'>
                    <div className='border w-full text-center py-2 px-6 rounded-md'>{t("labels.signin_google")}  <span className='text-red-500'>{t("labels.google")}</span></div>
                    <div className='border w-full text-center py-2 px-6 rounded-md'>{t("labels.signin_github")}  <span className='text-purple-500'>{t("labels.github")}</span></div>
                </div>
            </CardContent>
        </Card>
        {/* <div className='w-full col-span-2 flex justify-start p-12 m-5 gap-4 items-start flex-col'>
            <p className='text-2xl font-bold text-amber-600'>WELCOM TO SIGN UP FORM</p>
            <p className='text-sm font-mono'>Sign Up with email and password phone number in website.</p>
        </div> */}
    </div>
  )
}

export default page
