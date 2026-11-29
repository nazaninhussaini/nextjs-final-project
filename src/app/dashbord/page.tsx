import DashboardHeadar from '@/components/dashbord/dashboard-headar'
import DashbordSideBar from '@/components/dashbord/Dashbord-sidbar'
import { createClient } from '@/lib/utils/supabase/server'
import { redirect } from 'next/navigation';
import React from 'react'

async function page() {
  const supabase = await createClient();
  const user = await supabase.auth.getUser();
  console.log(user.data.user?.user_metadata)
  const {data, error} = await supabase.auth.getClaims();
  if(error || !data?.claims.sub){
    redirect("/signin");
  }
  return (
    <div> 
      <DashbordSideBar user = {user} />
      <div className='w-full justify-between'>
        <DashboardHeadar/>
        <h1>this is the min dashbord</h1>
      </div>
    </div>
  )
}

export default page
