// Get base API URL from environment variables
const API = import.meta.env.VITE_API;

/**
 * getRoutines
 * -----------------------------------
 * 1. Send GET request to /routines
 * 2. Convert response to JSON
 * 3. Return array of routines
 * 4. If error occurs, log it and return empty array
 */
export async function getRoutines() {
  try {
    const res = await fetch(API + "/routines");
    return await res.json();
  } catch (e) {
    console.error(e);
    return [];
  }
}

/**
 * createRoutine
 * -----------------------------------
 * 1. Send POST request to /routines
 * 2. Include token in Authorization header
 * 3. Send routine object { name, goal } in body
 * 4. If response not OK, throw error from API
 * 5. Otherwise do nothing (routine created)
 */
export async function createRoutine(token, routine) {
  const res = await fetch(API + "/routines", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
    },
    body: JSON.stringify(routine),
  });

  if (!res.ok) throw Error((await res.json()).message);
}

/**
 * deleteRoutine
 * -----------------------------------
 * 1. Send DELETE request to /routines/:id
 * 2. Include token in Authorization header
 * 3. If response not OK, throw error from API
 */
export async function deleteRoutine(token, id) {
  const res = await fetch(API + "/routines/" + id, {
    method: "DELETE",
    headers: { Authorization: "Bearer " + token },
  });

  if (!res.ok) throw Error((await res.json()).message);
}

/**
 * addSet
 * -----------------------------------
 * 1. Send POST request to /sets
 * 2. Include token in Authorization header
 * 3. Send setData { routineId, activityId, count } in body
 * 4. If response not OK, throw error
 * 5. If successful, return new set from API
 */
export async function addSet(token, setData) {
  const res = await fetch(API + "/sets", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
    },
    body: JSON.stringify(setData),
  });

  if (!res.ok) throw Error((await res.json()).message);
  return await res.json();
}

/**
 * deleteSet
 * -----------------------------------
 * 1. Send DELETE request to /sets/:setId
 * 2. Include token in Authorization header
 * 3. If response not OK, throw error
 */
export async function deleteSet(token, setId) {
  const res = await fetch(API + "/sets/" + setId, {
    method: "DELETE",
    headers: { Authorization: "Bearer " + token },
  });

  if (!res.ok) throw Error((await res.json()).message);
}
