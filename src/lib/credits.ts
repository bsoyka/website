/**
 * Who took a photo from the brand repo, such as "casual" for photo/casual.jpg.
 * Credits are kept there with the photos, so they change together.
 */
export const photoCredit = async (
  photo: string,
): Promise<string | undefined> => {
  const response = await fetch(
    "https://assets.bensoyka.com/photo-credits.json",
  );
  if (!response.ok) {
    console.warn(`Couldn't load photo credits: HTTP ${response.status}`);
    return undefined;
  }
  return (await response.json())[photo];
};
