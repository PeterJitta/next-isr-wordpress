interface Post {
  id: string
  title: string
  content: string
}

export const revalidate = 60
 
export async function generateStaticParams() {
  const posts: Post[] = await fetch('https://solar.datayolk.net/wp-json/wp/v2/posts').then((res) =>
    res.json()
  )
  return posts.map((post) => ({
    id: String(post.id),
  }))
}
 
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const post: Post = await fetch(`https://solar.datayolk.net/wp-json/wp/v2/posts/${id}`).then(
    (res) => res.json()
  )

  return (
    <main className="bg-white w-full min-h-screen text-black">
        {post.title ? (
            <>
      <h1>{(post.title as unknown as { rendered: string }).rendered}</h1>
      <div dangerouslySetInnerHTML={{ __html: (post.content as unknown as { rendered: string }).rendered }} />
            </>
        ) : "Not found"}
    </main>
  )
}