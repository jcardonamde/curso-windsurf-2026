import { mockPosts } from '../posts'

describe('Posts Library', () => {
  it('exports mockPosts array', () => {
    expect(mockPosts).toBeDefined()
    expect(Array.isArray(mockPosts)).toBe(true)
  })

  it('has correct number of posts', () => {
    expect(mockPosts).toHaveLength(4)
  })

  it('each post has required fields', () => {
    mockPosts.forEach((post, index) => {
      expect(post).toHaveProperty('id')
      expect(post).toHaveProperty('title')
      expect(post).toHaveProperty('summary')
      expect(post).toHaveProperty('content')
      expect(post).toHaveProperty('slug')
      expect(post).toHaveProperty('publishedAt')
      
      expect(typeof post.id).toBe('string')
      expect(typeof post.title).toBe('string')
      expect(typeof post.summary).toBe('string')
      expect(typeof post.content).toBe('string')
      expect(typeof post.slug).toBe('string')
      expect(typeof post.publishedAt).toBe('string')
    })
  })

  it('has unique IDs and slugs', () => {
    const ids = mockPosts.map(post => post.id)
    const slugs = mockPosts.map(post => post.slug)
    
    expect(new Set(ids).size).toBe(ids.length)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('has valid date format in publishedAt', () => {
    mockPosts.forEach(post => {
      const date = new Date(post.publishedAt)
      expect(date.getTime()).not.toBeNaN()
    })
  })

  it('has non-empty content', () => {
    mockPosts.forEach(post => {
      expect(post.title.length).toBeGreaterThan(0)
      expect(post.summary.length).toBeGreaterThan(0)
      expect(post.content.length).toBeGreaterThan(0)
    })
  })

  it('featured posts have featured property', () => {
    const featuredPosts = mockPosts.filter(post => post.featured)
    expect(featuredPosts.length).toBeGreaterThan(0)
    
    featuredPosts.forEach(post => {
      expect(post.featured).toBe(true)
    })
  })

  it('specific post data is correct', () => {
    const nextjsPost = mockPosts.find(post => post.slug === 'getting-started-nextjs-14')
    expect(nextjsPost).toBeDefined()
    expect(nextjsPost?.title).toBe('Getting Started with Next.js 16')
    expect(nextjsPost?.id).toBe('1')
    expect(nextjsPost?.featured).toBe(true)
  })

  it('posts are properly ordered', () => {
    const dates = mockPosts.map(post => new Date(post.publishedAt))
    const sortedDates = [...dates].sort((a, b) => b.getTime() - a.getTime())
    
    expect(dates).toEqual(sortedDates)
  })
})
