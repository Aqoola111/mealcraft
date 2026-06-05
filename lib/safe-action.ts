import {createSafeActionClient} from "next-safe-action";
import {betterAuth} from "@next-safe-action/adapter-better-auth";
import {auth} from "./auth";

export const actionClient = createSafeActionClient({
	handleServerError: (e) => {
		
	}
});

export const authClient = actionClient.use(betterAuth(auth));