'use client'
import {LoginForm} from "@/components/login-form";
import {RegisterForm} from "@/components/register-form";
import {Button} from "@/components/ui/button";
import {useState} from "react";

const Page = () => {
	const [flow, setFlow] = useState<'login' | 'register'>('register')
	return (
		<div className='flex flex-col items-center justify-center w-100 gap-4'>
			{
				flow === 'login' ? <LoginForm/> : <RegisterForm/>
			}
			{
				flow === 'register' ? (
					<div className='flex items-center gap-2'>
						<h1>
							Already have an account?
						</h1>
						<Button variant='outline' onClick={() => setFlow('login')}>Sign in</Button>
					</div>
					) :
					(
						<div className='flex items-center gap-2'>
							<h1>
								Don&apos;t have an account?
							</h1>
							<Button variant='outline' onClick={() => setFlow('register')}>Sign up now</Button>
						</div>
					)
			}
		</div>
	)
}
export default Page
