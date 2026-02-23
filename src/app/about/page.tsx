import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { mockProjects } from '@/lib/about';
import { mockTalks } from '@/lib/about';

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* About Me Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gray-50 rounded-lg shadow-lg p-8 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="order-2 lg:order-1">
                  <img
                    src="https://picsum.photos/seed/profile-developer/400/400.jpg"
                    alt="Profile photo of a software developer"
                    className="w-full h-96 object-cover rounded-lg shadow-lg"
                  />
                </div>
                <div className="order-1 lg:order-2">
                  <h1 className="text-4xl font-bold text-gray-900 mb-6">About me</h1>
                  <p className="text-gray-600 mb-4">
                    I'm a passionate full-stack developer with over 5 years of experience building modern web applications. 
                    I specialize in creating scalable, user-friendly solutions that solve real-world problems.
                  </p>
                  <p className="text-gray-600 mb-4">
                    My journey in web development started with a curiosity about how things work on the internet, 
                    and has evolved into a career focused on delivering exceptional digital experiences. 
                    I love working with cutting-edge technologies and staying up-to-date with industry trends.
                  </p>
                  <p className="text-gray-600 mb-4">
                    When I'm not coding, you can find me contributing to open-source projects, 
                    writing technical blog posts, or mentoring aspiring developers. 
                    I believe in the power of knowledge sharing and community collaboration.
                  </p>
                  <p className="text-gray-600 mb-8">
                    My expertise spans across frontend and backend technologies, with a particular focus on 
                    React, Next.js, Node.js, and cloud architecture. I'm always excited to take on new challenges 
                    and push the boundaries of what's possible on the web.
                  </p>
                  <Link
                    href="#contact"
                    className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                  >
                    Contact
                    <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-12">Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {mockProjects.map((project) => (
                <div key={project.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <img
                    src={`https://picsum.photos/seed/${project.image}/400/300.jpg`}
                    alt={project.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.slice(0, 2).map((tech, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 2 && (
                        <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded">
                          +{project.technologies.length - 2}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Talks Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-12">Talks</h2>
            <div className="space-y-8">
              {mockTalks.map((talk) => (
                <div key={talk.id} className="bg-gray-50 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="flex flex-col md:flex-row">
                    <div className="md:w-1/3">
                      <img
                        src={`https://picsum.photos/seed/${talk.thumbnail}/400/250.jpg`}
                        alt={talk.title}
                        className="w-full h-48 md:h-full object-cover"
                      />
                    </div>
                    <div className="md:w-2/3 p-6 lg:p-8">
                      <div className="mb-4">
                        <span className="text-sm text-gray-500 font-medium">
                          {talk.duration}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-3">
                        {talk.title}
                      </h3>
                      <p className="text-gray-600 mb-6 line-clamp-2">
                        {talk.summary}
                      </p>
                      <Link
                        href="#talks"
                        className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
                      >
                        View talk
                        <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
