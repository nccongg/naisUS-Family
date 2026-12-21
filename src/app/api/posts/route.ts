import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"


export const dynamic = "force-dynamic"

export async function GET() {
  try {
    const posts = await prisma.post.findMany({
      where: { status: "published" },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        title: true,
        slug: true,
        excerpt: true,
        author: true,
        thumbnail: true,
        category: true,
        createdAt: true,
      },
    })

    return NextResponse.json(posts)
  } catch (error) {
    console.error("Error fetching posts:", error)
    return NextResponse.json(
      { error: "Failed to fetch posts" },
      { status: 500 }
    )
  }
}

