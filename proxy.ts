import { createNextMiddleware } from "gt-next/middleware";
import type { NextRequest } from "next/server";

const routeLocale = createNextMiddleware();

export default function proxy(request: NextRequest) {
    const response = routeLocale(request);
    if (request.nextUrl.pathname === "/") {
        response.headers.set("Cache-Control", "private, no-store");
    }

    return response;
}

export const config = {
    matcher: ["/((?!api|static|.*\\..*|_next).*)"],
};
