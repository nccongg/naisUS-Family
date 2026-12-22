import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  const posts = [
    {
      title: "Welcome to NaisUS Family!",
      slug: "welcome-to-naisus-family",
      content: `# Welcome to NaisUS Family!\n\nWe are a group of developers, designers, and technology enthusiasts. Here you will find notes about technology, project updates, and lessons from the products we build together.\n\n## What We Do\n\nWe learn through practice, collaborate on useful projects, and share what we discover along the way.`,
      excerpt: "Meet the team sharing technology, project stories, and the things we learn along the way.",
    },
    {
      title: "React Hooks: Why Does useEffect Run Twice?",
      slug: "react-useeffect-runs-twice",
      content: `# React Hooks: Why Does useEffect Run Twice?\n\nA common question from React beginners: why does my effect run twice?\n\n## The short answer\n\nIn React 18+, Strict Mode may run effects an extra time in development to help reveal unsafe side effects. This is expected behavior, not a production bug.\n\n## What should you do?\n\nMake effects safe to start and clean up. Check that your dependencies are correct, and return a cleanup function when the effect creates subscriptions or other resources.\n\nIn production, this extra development check does not happen. Happy coding!`,
      excerpt: "Why React may run an effect twice in development, and how to make your effects safe.",
    },
    {
      title: "Next.js 14: What Is the App Router?",
      slug: "nextjs-14-app-router",
      content: `# Next.js 14: What Is the App Router?\n\nThe App Router is Next.js's file-based routing system built around React Server Components. It supports layouts, nested routes, streaming, and loading states.\n\n## App Router and Pages Router\n\nThe Pages Router uses files in the \`pages/\` directory and remains a supported way to build Next.js apps. The App Router uses the \`app/\` directory and adds nested layouts and server components.\n\n## Should you migrate?\n\nYou do not need to rush. Both routers work; choose based on your project needs and migrate when the App Router features are useful to you.`,
      excerpt: "A practical introduction to the Next.js App Router, its features, and when to use it.",
    },
    {
      title: "TypeScript: When Should You Use 'any'?",
      slug: "typescript-when-to-use-any",
      content: `# TypeScript: When Should You Use 'any'?\n\nThe short answer is: rarely. The \`any\` type disables checking for a value, which also removes useful editor hints and compile-time feedback.\n\n## Try these options first\n\n- Use \`unknown\` when the type is not known yet, then narrow it before use.\n- Use a type assertion only when you have evidence the value has that type.\n- Use generics when a function should preserve the type it receives.\n\n\`\`\`typescript\nfunction identity<T>(value: T): T {\n  return value\n}\n\`\`\`\n\nPrefer the narrowest type that accurately describes your data.`,
      excerpt: "Why 'any' weakens TypeScript and what to use when a value's type is not yet known.",
    },
    {
      title: "Docker: What Is a Container?",
      slug: "docker-containers-explained",
      content: `# Docker: What Is a Container?\n\nA container packages an application with the files and dependencies it needs to run. This helps the app behave consistently across development, testing, and production environments.\n\n## Containers and virtual machines\n\nVirtual machines include a full guest operating system. Containers share the host kernel, so they are often smaller and start faster.\n\n## Why use containers?\n\nContainers can make deployments more repeatable, isolate application processes, and simplify moving workloads between compatible environments. They are useful tools, though they do not remove the need to manage security and configuration.`,
      excerpt: "A simple introduction to Docker containers, how they differ from virtual machines, and why teams use them.",
    },
    {
      title: "CI/CD: Automating Your Delivery Pipeline",
      slug: "cicd-automation",
      content: `# CI/CD: Automating Your Delivery Pipeline\n\nContinuous integration and delivery help teams validate and ship code through a repeatable process.\n\n## The basics\n\n- **Continuous integration (CI)** runs checks when code changes are committed.\n- **Continuous delivery (CD)** prepares validated changes for release.\n\n## Why teams use CI/CD\n\nAutomated checks can catch issues earlier, make releases more consistent, and reduce repetitive work. A useful pipeline starts with the checks that matter most to your project, then grows as the team learns.`,
      excerpt: "How CI/CD pipelines help teams validate changes and ship software more consistently.",
    },
  ]

  for (const post of posts) {
    await prisma.post.upsert({
      where: { slug: post.slug },
      update: {},
      create: post,
    })
  }

  const members = [
    { id: 1, name: "C", role: "Development Lead", bio: "Leads the development team and supports members as they build and maintain projects.", avatar: "/images/members/meme-rong-3-dau.jpg", social: { tiktok: "https://tiktok.com", facebook: "https://facebook.com" }, sortOrder: 1 },
    { id: 2, name: "N", role: "Content Engineer", bio: "Develops and maintains content across the team's communication channels.", avatar: "/images/members/meme-rong-3-dau.jpg", social: { instagram: "https://instagram.com", youtube: "https://youtube.com" }, sortOrder: 2 },
    { id: 3, name: "H", role: "HR and Design", bio: "Supports team operations and creates design assets for our projects.", avatar: "/images/members/meme-rong-3-dau.jpg", social: { tiktok: "https://tiktok.com", instagram: "https://instagram.com" }, sortOrder: 3 },
  ]
  for (const member of members) {
    await prisma.member.upsert({ where: { id: member.id }, update: {}, create: { ...member, social: JSON.stringify(member.social) } })
  }
  await prisma.siteProfile.upsert({ where: { id: 1 }, update: {}, create: { id: 1, displayName: "NaisUS Family", bio: "A technology team learning and building together." } })

  console.log('Seeding completed!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
