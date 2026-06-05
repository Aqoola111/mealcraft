"use client"

import {signUpAction} from "@/actions/auth";
import {registerSchema} from "@/lib/types/auth";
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


type RegisterFormValues = z.infer<typeof registerSchema>

export function RegisterForm() {
	const [showPassword, setShowPassword] = useState(false)
	const [showConfirmPassword, setShowConfirmPassword] = useState(false)
	const router = useRouter()
	
	const {executeAsync} = useAction(signUpAction, {
		onSuccess: () => {
			router.push('/')
		},
		onError: (error) => {
			toast.error(`Failed to Sign Up ${error.error.thrownError?.message}`)
		},
	})
	
	const form = useForm<RegisterFormValues>({
		resolver: zodResolver(registerSchema),
		defaultValues: {
			name: "",
			email: "",
			password: "",
			confirmPassword: "",
		},
	})
	
	const onSubmit = async (data: RegisterFormValues) => {
		await executeAsync(data)
	}
	
	return (
		<Card className="w-full sm:max-w-md mx-auto">
			<CardHeader>
				<CardTitle>Sign Up</CardTitle>
				<CardDescription>
					Create an account to start building your recipes.
				</CardDescription>
			</CardHeader>
			<CardContent>
				<form id="register-form" onSubmit={form.handleSubmit(onSubmit)}>
					<FieldGroup>
						<Controller
							name="name"
							control={form.control}
							render={({field, fieldState}) => (
								<Field data-invalid={fieldState.invalid}>
									<FieldLabel htmlFor="register-name">Name</FieldLabel>
									<Input
										{...field}
										id="register-name"
										aria-invalid={fieldState.invalid}
										placeholder="John Doe"
										autoComplete="name"
									/>
									{fieldState.invalid && (
										<FieldError errors={[fieldState.error]}/>
									)}
								</Field>
							)}
						/>
						
						<Controller
							name="email"
							control={form.control}
							render={({field, fieldState}) => (
								<Field data-invalid={fieldState.invalid}>
									<FieldLabel htmlFor="register-email">Email</FieldLabel>
									<Input
										{...field}
										id="register-email"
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
									<FieldLabel htmlFor="register-password">Password</FieldLabel>
									<div className="relative">
										<Input
											{...field}
											id="register-password"
											type={showPassword ? "text" : "password"}
											aria-invalid={fieldState.invalid}
											placeholder="••••••••"
											className="pr-10"
											autoComplete="new-password"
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
						
						<Controller
							name="confirmPassword"
							control={form.control}
							render={({field, fieldState}) => (
								<Field data-invalid={fieldState.invalid}>
									<FieldLabel htmlFor="register-confirm-password">Confirm Password</FieldLabel>
									<div className="relative">
										<Input
											{...field}
											id="register-confirm-password"
											type={showConfirmPassword ? "text" : "password"}
											aria-invalid={fieldState.invalid}
											placeholder="••••••••"
											className="pr-10"
											autoComplete="new-password"
										/>
										<button
											type="button"
											onClick={() => setShowConfirmPassword(!showConfirmPassword)}
											className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
										>
											{showConfirmPassword ? <EyeOff className="h-4 w-4"/> :
												<Eye className="h-4 w-4"/>}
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
					<Button type="submit" form="register-form">
						Sign Up
					</Button>
				</Field>
			</CardFooter>
		</Card>
	)
}