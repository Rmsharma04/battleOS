import { useCallback, useEffect, useState } from "react";
import {
  archiveEvent,
  createEvent,
  deleteEvent,
  listEvents,
  updateEvent,
} from "@/lib/eventsApi";

export function useEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [mutating, setMutating] = useState(false);

  const refresh = useCallback(async () => {
    setError("");
    setLoading(true);
    try {
      const data = await listEvents();
      setEvents(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Failed to load events");
      setEvents([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const create = useCallback(
    async (payload) => {
      setMutating(true);
      setError("");
      try {
        const created = await createEvent(payload);
        setEvents((prev) => [created, ...prev.filter((e) => e.id !== created.id)]);
        return created;
      } catch (err) {
        setError(err.message || "Failed to create event");
        throw err;
      } finally {
        setMutating(false);
      }
    },
    []
  );

  const update = useCallback(async (id, payload) => {
    setMutating(true);
    setError("");
    try {
      const updated = await updateEvent(id, payload);
      setEvents((prev) =>
        prev.map((e) => (e.id === id ? updated : e)).sort((a, b) => {
          const ta = new Date(a.updated_at || a.created_at || 0).getTime();
          const tb = new Date(b.updated_at || b.created_at || 0).getTime();
          return tb - ta;
        })
      );
      return updated;
    } catch (err) {
      setError(err.message || "Failed to update event");
      throw err;
    } finally {
      setMutating(false);
    }
  }, []);

  const archive = useCallback(async (id) => {
    setMutating(true);
    setError("");
    try {
      const updated = await archiveEvent(id);
      setEvents((prev) => prev.map((e) => (e.id === id ? updated : e)));
      return updated;
    } catch (err) {
      setError(err.message || "Failed to archive event");
      throw err;
    } finally {
      setMutating(false);
    }
  }, []);

  const remove = useCallback(async (id) => {
    setMutating(true);
    setError("");
    try {
      await deleteEvent(id);
      setEvents((prev) => prev.filter((e) => e.id !== id));
    } catch (err) {
      setError(err.message || "Failed to delete event");
      throw err;
    } finally {
      setMutating(false);
    }
  }, []);

  return {
    events,
    loading,
    error,
    mutating,
    setError,
    refresh,
    create,
    update,
    archive,
    remove,
  };
}
