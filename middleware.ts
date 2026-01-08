export { default } from "next-auth/middleware"

export const config = { matcher: ["/details/:path*", "/admin/:path*"] }
