const ALLOWED_ORIGIN = 'https://rickandmortyapi.com';

export const getCharacterRequest = async (url) => {
  const parsed = new URL(url);
  if (parsed.origin !== ALLOWED_ORIGIN || !parsed.pathname.startsWith('/api/')) {
    throw new Error('Invalid API URL');
  }
  const res = await fetch(parsed.toString(), { method: 'GET' });
  if (!res.ok) {
    const err = new Error(`HTTP ${res.status}`);
    err.response = { status: res.status };
    throw err;
  }
  return { data: await res.json() };
};
