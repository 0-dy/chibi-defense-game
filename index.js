export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    let pathname = url.pathname;
    
    if (pathname === '/') {
      pathname = '/index.html';
    }
    
    try {
      return await env.ASSETS.fetch(pathname);
    } catch (e) {
      return new Response('Not found', { status: 404 });
    }
  }
};
