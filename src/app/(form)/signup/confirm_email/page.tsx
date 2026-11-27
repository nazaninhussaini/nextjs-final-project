import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'
import React from 'react'

function page() {
  return (
    <div className='w-full h-screen flex justify-center items-center'>
      <Card className='w-6/12'>
        <CardHeader>
          <CardTitle>Confirm your email</CardTitle>
          <CardDescription>We have sent you a confirmation email to verify email address please check your inbox</CardDescription>
        </CardHeader>
        <CardContent>
          <Link href="/" >Go Home</Link>
        </CardContent>
      </Card>
    </div>
  )
}

export default page
