import { supabase } from "./supabase";

const TABLE = "animals";
const BUCKET = "animals";

/**
 * Upload an image to Supabase Storage and return the public URL.
 */
export async function uploadImage(file) {
  const filename = `${Date.now()}_${file.name}`;
  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(filename, file);

  if (error) throw error;

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(filename);
  return { url: data.publicUrl, path: filename };
}

/**
 * Add a new animal to Supabase.
 */
export async function addAnimal(data) {
  const { data: inserted, error } = await supabase
    .from(TABLE)
    .insert({
      name: data.name,
      species: data.species,
      breed: data.breed,
      age: data.age,
      gender: data.gender,
      size: data.size,
      description: data.description,
      personality: data.personality,
      image: data.image,
      image_path: data.imagePath,
      author: data.author,
      source: data.source,
    })
    .select()
    .single();

  if (error) throw error;
  return inserted.id;
}

/**
 * Get all community animals from Supabase.
 */
export async function getAnimals() {
  const { data, error } = await supabase
    .from(TABLE)
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data.map((row) => ({
    ...row,
    imagePath: row.image_path,
  }));
}

/**
 * Get a single animal by ID.
 */
export async function getAnimalById(id) {
  const { data, error } = await supabase
    .from(TABLE)
    .select("*")
    .eq("id", id)
    .single();

  if (error) return null;
  return { ...data, imagePath: data.image_path };
}

/**
 * Delete an animal and its image.
 */
export async function deleteAnimal(id, imagePath) {
  await supabase.from(TABLE).delete().eq("id", id);
  if (imagePath) {
    await supabase.storage.from(BUCKET).remove([imagePath]);
  }
}
