const STRAPI_URL = import.meta.env.STRAPI_URL;

export async function fetchStrapi(endpoint: string) {
  const response = await fetch(`${STRAPI_URL}/api/${endpoint}`);
  const data = await response.json();
  return data.data;
}