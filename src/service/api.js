const API_BASE_URL = "http://localhost:5050/api";

// ======================
// GENERIC GALLERY FETCHER
// ======================
async function fetchGallery(category) {
  try {
    const res = await fetch(`${API_BASE_URL}/${category}`);

    if (!res.ok) {
      throw new Error(`Failed to fetch ${category} gallery`);
    }

    const json = await res.json();

    // backend structure:
    // { success, count, data }
    return json.data || [];
  } catch (error) {
    console.error(`${category} gallery error:`, error);
    return [];
  }
}

// ======================
// SPECIFIC EXPORTS
// ======================

// Courses gallery
export function getCoursesGallery() {
  return fetchGallery("courses");
}

// Quran gallery
export function getQuranGallery() {
  return fetchGallery("quran");
}

// Events gallery
export function getEventsGallery() {
  return fetchGallery("events");
}

// Teachers gallery
export function getTeachersGallery() {
  return fetchGallery("teachers");
}

// ======================
// DEFAULT (optional shortcut)
// ======================
export function getGallery(category = "courses") {
  return fetchGallery(category);
}
