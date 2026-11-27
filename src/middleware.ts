import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(_request: NextRequest) {
	const response = NextResponse.next();
	response.headers.set("x-dcs-middleware", "dcs-next-middleware-marker");
	return response;
}
