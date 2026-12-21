import { NextResponse, type NextRequest } from "next/server";
import { projects } from "./data/projects";

const slugs = new Set(projects.map(p => p.slug));

export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (!slugs.has(slug)) {
    return NextResponse.rewrite(new URL("/404", request.url), { status: 404 });
  }
  return NextResponse.next();
}

export const config = { matcher: "/proyek/:slug" };
