import { supabase } from "./supabase";

const TABLE = "adoption_requests";

/**
 * Submit an adoption request.
 */
export async function submitAdoptionRequest(data) {
  const { data: inserted, error } = await supabase
    .from(TABLE)
    .insert({
      animal_id: data.animalId,
      animal_name: data.animalName,
      animal_species: data.animalSpecies,
      animal_image: data.animalImage,
      animal_source: data.animalSource,
      requester_name: data.requesterName,
      requester_email: data.requesterEmail,
      requester_phone: data.requesterPhone,
      message: data.message,
    })
    .select()
    .single();

  if (error) throw error;

  // Save to localStorage for tracking
  const requests = JSON.parse(localStorage.getItem("adoption_requests") || "[]");
  requests.push(inserted.id);
  localStorage.setItem("adoption_requests", JSON.stringify(requests));

  return inserted;
}

/**
 * Get adoption requests by IDs (from localStorage).
 */
export async function getMyRequests() {
  const ids = JSON.parse(localStorage.getItem("adoption_requests") || "[]");
  if (ids.length === 0) return [];

  const { data, error } = await supabase
    .from(TABLE)
    .select("*")
    .in("id", ids)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}
