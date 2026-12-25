import { useCallback, useEffect, useState } from "react";
import { getShipments } from "../api/mockShipments";
import type { Shipment } from "../../../types";

export function useShipments() {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [requestVersion, setRequestVersion] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    getShipments()
      .then((records) => {
        if (active) setShipments(records);
      })
      .catch(() => {
        if (active) setError("We couldn't load the shipment data. Please try again.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [requestVersion]);

  const retry = useCallback(() => setRequestVersion((version) => version + 1), []);

  return { shipments, setShipments, loading, error, retry };
}
