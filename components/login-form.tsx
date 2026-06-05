"use client"

import {signInAction} from "@/actions/auth";
import {loginSchema} from "@/lib/types/auth";
import {useAction} from "next-safe-action/hooks";
import {useRouter} from "next/navigation";
import * as React from "react"
import {useState} from "react"
import {zodResolver} from "@hookform/resolvers/zod"
import {Controller, useForm} from "react-hook-form"
import {toast} from "sonner";
import * as z from "zod"
import {Eye, EyeOff} from "lucide-react"

import {Button} from "@/components/ui/button"
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card"
import {
	Field,
	FieldError,
	FieldGroup,
	FieldLabel,
} from "@/components/ui/field"
import {Input} from "@/components/ui/input"


type LoginFormValues = z.infer<typeof loginSchema>

export function LoginForm() {
	const [showPassword, setShowPassword] = useState(false)
	const router = useRouter()
	
	const {executeAsync} = useAction(signInAction, {
		onSuccess: () => {
			router.push('/')
		},
		onError: (error) => {
			toast.error(`Failed to log in ${error.error.thrownError?.message}`)
		}
	})
	
	const form = useForm<LoginFormValues>({
		resolver: zodResolver(loginSchema),
		defaultValues: {
			email: "",
			password: "",
		},
	})
	
	const onSubmit = async (data: LoginFormValues) => {
		await executeAsync(data)
	}
	
	return (
		<Card className="w-full sm:max-w-md mx-auto">
			<CardHeader>
				<CardTitle>Sign In</CardTitle>
				<CardDescription>
					Welcome back. Enter your credentials to access your account.
				</CardDescription>
			</CardHeader>
			<CardContent>
				<form id="login-form" onSubmit={form.handleSubmit(onSubmit)}>
					<FieldGroup>
						<Controller
							name="email"
							control={form.control}
							render={({field, fieldState}) => (
								<Field data-invalid={fieldState.invalid}>
									<FieldLabel htmlFor="login-email">Email</FieldLabel>
									<Input
										{...field}
										id="login-email"
										type="email"
										aria-invalid={fieldState.invalid}
										placeholder="example@mail.com"
										autoComplete="email"
									/>
									{fieldState.invalid && (
										<FieldError errors={[fieldState.error]}/>
									)}
								</Field>
							)}
						/>
						
						<Controller
							name="password"
							control={form.control}
							render={({field, fieldState}) => (
								<Field data-invalid={fieldState.invalid}>
									<FieldLabel htmlFor="login-password">Password</FieldLabel>
									<div className="relative">
										<Input
											{...field}
											id="login-password"
											type={showPassword ? "text" : "password"}
											aria-invalid={fieldState.invalid}
											placeholder="••••••••"
											className="pr-10"
											autoComplete="current-password"
										/>
										<button
											type="button"
											onClick={() => setShowPassword(!showPassword)}
											className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
										>
											{showPassword ? <EyeOff className="h-4 w-4"/> : <Eye className="h-4 w-4"/>}
										</button>
									</div>
									{fieldState.invalid && (
										<FieldError errors={[fieldState.error]}/>
									)}
								</Field>
							)}
						/>
					</FieldGroup>
				</form>
			</CardContent>
			<CardFooter>
				<Field orientation="horizontal">
					<Button type="button" variant="outline" onClick={() => form.reset()}>
						Reset
					</Button>
					<Button type="submit" form="login-form">
						Sign In
					</Button>
				</Field>
			</CardFooter>
		</Card>
	)
}