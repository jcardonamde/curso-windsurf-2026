import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Container from '@/components/ui/Container';
import Section from '@/components/layout/Section';
import Heading from '@/components/ui/Heading';
import Card from '@/components/ui/Card';
import LinkButton from '@/components/ui/LinkButton';
import Link from 'next/link';
import { fetchPosts } from '@/lib/api';

export default async function Home() {
  const posts = await fetchPosts();
  const featuredPost = posts.find(post => post.featured);
  const recentPosts = posts.filter(post => !post.featured).slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <Section variant="white">
          <Container>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1">
                <img
                  src="https://picsum.photos/seed/technology-coding/400/400.jpg"
                  alt="Technology and coding workspace"
                  className="w-full h-96 object-cover rounded-lg shadow-lg"
                />
              </div>
              <div className="order-1 md:order-2">
                <Heading level={2}>About me</Heading>
                <p className="text-gray-600 mb-4">
                  I'm a passionate full-stack developer with expertise in modern web technologies. 
                  I love building scalable and user-friendly applications that solve real-world problems.
                </p>
                <p className="text-gray-600 mb-6">
                  With several years of experience in the industry, I've worked on various projects 
                  ranging from small business websites to large enterprise applications. My focus is 
                  always on writing clean, maintainable code and delivering exceptional user experiences.
                </p>
                <LinkButton href="/about" variant="primary">See more</LinkButton>
              </div>
            </div>
          </Container>
        </Section>

        <Section variant="gray">
          <Container>
            <Heading level={2} centered>Latest from the Blog</Heading>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Featured Article */}
              <Card>
                <div className="p-8">
                  <div className="mb-4">
                    <span className="text-sm text-blue-600 font-semibold">Featured</span>
                  </div>
                  <Heading level={3}>{featuredPost?.title}</Heading>
                  <p className="text-gray-600 mb-6">
                    {featuredPost?.summary}
                  </p>
                  <LinkButton href={`/blog/${featuredPost?.slug}`}>Read more</LinkButton>
                </div>
              </Card>

              {/* Recent Posts List */}
              <div className="space-y-6">
                <Heading level={3}>Recent Posts</Heading>
                {recentPosts.map((post) => (
                  <Card key={post.id} hover={false} className="p-6 flex space-x-4">
                    <img
                      src={`https://picsum.photos/seed/${post.slug}/100/100.jpg`}
                      alt={post.title}
                      className="w-24 h-24 object-cover rounded-lg flex-shrink-0"
                    />
                    <div className="flex-grow">
                      <Heading level={4}>{post.title}</Heading>
                      <p className="text-gray-600 text-sm mb-3">
                        {post.summary}
                      </p>
                      <LinkButton href={`/blog/${post.slug}`} icon="none">Read</LinkButton>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </Container>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
