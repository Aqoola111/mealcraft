import {z} from "zod";

export const registerSchema = z
	.object({
		name: z
			.string()
			.min(2, "Name must be at least 2 characters."),
		email: z
			.email("Please enter a valid email address."),
		password: z
			.string()
			.min(8, "Password must be at least 8 characters.")
			.max(32, "Password cannot exceed 32 characters."),
		confirmPassword: z
			.string()
			.min(1, "Please confirm your password."),
	})
	.refine((data) => data.password === data.confirmPassword, {
		path: ["confirmPassword"],
		message: "Passwords do not match.",
	})

export const loginSchema = z.object({
	email: z
		.email("Please enter a valid email address."),
	password: z
		.string()
		.min(8, "Password must be at least 8 characters."),
})