"use client";

import { useEffect, useState } from "react";
import { client } from "./sanity";

export function useLiveQuery(query: string, params: any) {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    let subscription: any;
    let isMounted = true;

    async function init() {
      try {
        // Initial fetch
        const initial = await client.fetch(query, params);

        if (isMounted) {
          setData(Array.isArray(initial) ? initial : []);
        }

        // Subscribe to changes
        subscription = client
          .listen(query, params, { visibility: "query" })
          .subscribe(async () => {
            try {
              const updated = await client.fetch(query, params);

              if (isMounted) {
                setData(Array.isArray(updated) ? updated : []);
              }
            } catch (err) {
              console.error("Refetch error:", err);
            }
          });
      } catch (err) {
        console.error("Live query init error:", err);
      }
    }

    init();

    return () => {
      isMounted = false;
      subscription?.unsubscribe?.();
    };
  }, [query, JSON.stringify(params)]);

  return data;
}
