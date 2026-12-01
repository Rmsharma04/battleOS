import { apiFetch } from "@/lib/api";

export function listEvents() {
  return apiFetch("/events");
}

export function getEvent(id) {
  return apiFetch(`/events/${id}`);
}

export function createEvent(payload) {
  return apiFetch("/events", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updateEvent(id, payload) {
  return apiFetch(`/events/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

export function archiveEvent(id) {
  return apiFetch(`/events/${id}/archive`, { method: "POST" });
}

export function deleteEvent(id) {
  return apiFetch(`/events/${id}`, { method: "DELETE" });
}
