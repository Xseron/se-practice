export interface GhostPost {
  id: string
  title: string
  excerpt: string
  date: string
  slug: string
}

interface GhostApiPost {
  id: string
  title: string
  excerpt: string
  custom_excerpt: string | null
  slug: string
  published_at: string
}

export function useGhostPosts() {
  const config = useRuntimeConfig()
  const posts = ref<GhostPost[]>([])

  const apiUrl = `${config.public.ghostUrl}/ghost/api/content/posts/`

  useFetch<{ posts: GhostApiPost[] }>(apiUrl, {
    params: {
      key: config.public.ghostKey,
      limit: 3,
      fields: 'id,title,slug,excerpt,custom_excerpt,published_at',
    },
  }).then(({ data }) => {
    if (data.value?.posts) {
      posts.value = data.value.posts.map((p) => ({
        id: p.id,
        title: p.title,
        excerpt: p.custom_excerpt || p.excerpt,
        date: p.published_at.split('T')[0],
        slug: p.slug,
      }))
    }
  })

  return { posts }
}
