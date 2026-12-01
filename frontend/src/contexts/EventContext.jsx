import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { getEvent } from "@/lib/eventsApi";

const EventContext = createContext({
  event: null,
  status: "loading", // "loading" | "ready" | "error"
  error: "",
  refreshEvent: async () => {},
  permissions: {},
});

function buildPermissions(user, event) {
  const role = user?.role;
  const isAdmin = role === "admin";
  const archived = event?.status === "Archived";

  return {
    role: role || null,
    canEditEvent: isAdmin && !archived,
    canArchiveEvent: isAdmin && !archived,
    canDeleteEvent: isAdmin,
    canManageRegistration: isAdmin || role === "registration",
    canManageStage: isAdmin || role === "emcee",
    canManageJudges: isAdmin || role === "judge",
    canViewResults: Boolean(role),
    canManageSettings: isAdmin,
  };
}

export function EventProvider({ children }) {
  const { eventId } = useParams();
  const { user } = useAuth();
  const [event, setEvent] = useState(null);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");

  const refreshEvent = useCallback(async () => {
    if (!eventId) {
      setEvent(null);
      setStatus("error");
      setError("Missing event id");
      return null;
    }
    const data = await getEvent(eventId);
    setEvent(data);
    setStatus("ready");
    setError("");
    return data;
  }, [eventId]);

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");
    setError("");
    setEvent(null);

    (async () => {
      try {
        const data = await getEvent(eventId);
        if (cancelled) return;
        setEvent(data);
        setStatus("ready");
      } catch (err) {
        if (cancelled) return;
        setEvent(null);
        setStatus("error");
        setError(err.message || "Failed to load event");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [eventId]);

  const permissions = useMemo(
    () => buildPermissions(user, event),
    [user, event]
  );

  const value = useMemo(
    () => ({
      event,
      status,
      error,
      refreshEvent,
      permissions,
      eventId,
    }),
    [event, status, error, refreshEvent, permissions, eventId]
  );

  return (
    <EventContext.Provider value={value}>{children}</EventContext.Provider>
  );
}

export function useEvent() {
  return useContext(EventContext);
}
