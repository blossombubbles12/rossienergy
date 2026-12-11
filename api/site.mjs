import { handleRequest } from '../http-handler.mjs';

export default function site(request, response) {
  const url = new URL(request.url, 'http://localhost');
  const routedPath = url.searchParams.get('__rossi_path');
  return handleRequest(request, response, { routedPath: routedPath ?? url.pathname, serverless: true });
}
