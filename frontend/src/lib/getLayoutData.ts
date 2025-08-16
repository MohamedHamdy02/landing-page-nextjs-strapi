const BASE_URL = process.env.BACKEND_URL;

export async function getLayoutData(
  lang: string,
  endpoint: string,
  populateParams?: string,
) {
  const queryString = populateParams ? `&${populateParams}` : "";

  const response = await fetch(
    `${BASE_URL}/${endpoint}?locale=${lang}${queryString}`,
    { cache: "force-cache", next: { tags: [endpoint] } },
  );

  const { data } = await response.json();
  return data;
}
