"use server";


import {auth} from "@/lib/auth";
import {loginSchema, registerSchema} from "@/lib/types/auth";
import {headers} from "next/headers";
import {actionClient} from "@/lib/safe-action";


export const signUpAction = actionClient.inputSchema(registerSchema)
	.action(async ({parsedInput: {name, email, password}}) => {
		const response = await auth.api.signUpEmail({
			body: {name, email, password},
			headers: await headers(),
		});
		return {user: response.user};
	});

export const signInAction = actionClient.inputSchema(loginSchema).action(async ({parsedInput: {email, password}}) => {
	const response = await auth.api.signInEmail({
		body: {email, password},
		headers: await headers(),
	})
	return {user: response.user};
})

