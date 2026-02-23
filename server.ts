import { mockPosts } from './src/lib/posts.js';

/**
 * Server for serving mock posts data at /posts endpoint.
 * @param {Object} [options] - Options for the server.
 * @param {number} [options.port=3001] - Port number for the server.
 * @returns {BunServer} - Bun server instance.
 */
const server = Bun.serve({
  port: 3001,
  fetch(req: Request) {
    const url = new URL(req.url);
    
    // Only handle GET requests to /posts endpoint
    if (req.method === 'GET' && url.pathname === '/posts') {
      return new Response(JSON.stringify(mockPosts), {
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET',
          'Access-Control-Allow-Headers': 'Content-Type',
        },
      });
    }
    
    // Handle 404 for other routes
    return new Response('Not Found', { status: 404 });
  },
});

console.log(`🚀 Server running on http://localhost:${server.port}`);
console.log(`📝 Posts endpoint available at http://localhost:${server.port}/posts`);
