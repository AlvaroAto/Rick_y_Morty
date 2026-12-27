export const getCharactersFiltered = async (name = '', gender = '', status = '') => {
  const params = new URLSearchParams();
  if (name) params.set('name', name);
  if (gender) params.set('gender', gender);
  if (status) params.set('status', status);

  const res = await fetch(
    `https://rickandmortyapi.com/api/character?${params.toString()}`,
    { method: 'GET' }
  );
  if (!res.ok) {
    const err = new Error(`HTTP ${res.status}`);
    err.response = { status: res.status };
    throw err;
  }
  return { data: await res.json() };
};
