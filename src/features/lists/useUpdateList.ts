import { updateTMDBList } from "../../api/tmdb";

export async function updateList({
  listId,
  name,
  description,
  iso_639_1: language,
}: {
  listId: number;
  name: string;
  description: string;
  iso_639_1: string;
}): Promise<void> {
  await updateTMDBList({ listId, name, description, language });
}
