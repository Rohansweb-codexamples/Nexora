export default function handler(request, response) {
  response.setHeader('Cache-Control', 'no-store');
  response.status(200).json({
    ok: true,
    service: 'nexora-api',
    status: 'online',
    timestamp: new Date().toISOString()
  });
}
