import {auth} from "@/lib/auth";
import {headers} from "next/headers";
import {NextResponse} from "next/server";
import type {NextRequest} from "next/server";

const publicRoutes = ["/auth"];

export const proxy = async (request: NextRequest) => {
	const {pathname} = request.nextUrl;
	
	console.log('here 1')
	if (
		pathname.startsWith("/api") ||
		pathname.startsWith("/_next") ||
		pathname.includes(".")
	) {
		return NextResponse.next();
	}
	
	const isPublicRoute = publicRoutes.some((route) => pathname === route);
	
	const session = await auth.api.getSession({
		headers: await headers()
	})
	
	
	if (!session && !isPublicRoute) {
		const authUrl = new URL("/auth", request.url);
		authUrl.searchParams.set("callbackUrl", pathname);
		return NextResponse.redirect(authUrl);
	}
	
	if (session && isPublicRoute) {
		return NextResponse.redirect(new URL("/", request.url));
	}
	
	return NextResponse.next();
}

export default proxy;

export const config = {
	matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};