import Link from "next/link"

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="font-mono text-sm font-bold text-primary">404</p>
      <h1 className="mt-2 text-3xl font-extrabold text-foreground">That topic isn&apos;t here (yet)</h1>
      <p className="mt-3 text-muted-foreground">Try the search bar (press /) or pick a course from the top navigation.</p>
      <Link href="/" className="mt-6 inline-block rounded-lg bg-primary px-4 py-2 font-semibold text-primary-foreground">
        Back to all courses
      </Link>
    </div>
  )
}
