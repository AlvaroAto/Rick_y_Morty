const API_BASE = 'https://rickandmortyapi.com/api/character';

export const getCharactersRequest = async () => {
  const res = await fetch(API_BASE, { method: 'GET' });
  if (!res.ok) {
    const err = new Error(`HTTP ${res.status}`);
    err.response = { status: res.status };
    throw err;
  }
  return { data: await res.json() };
};
