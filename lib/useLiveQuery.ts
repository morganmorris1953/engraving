"use client";

import { useEffect, useState } from "react";
import { client } from "./sanity";

export function useLiveQuery(query: string, params: any) {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    let subscription: any;
    let isMounted = true;

    async function init() {
      try {
        // Initial fetch
        const initial = await client.fetch(query, params);
        if (isMounted) {
          setData(initial);
        }

        // Subscribe to real-time updates
        subscription = client
          .listen(query, params, {
            visibility: "query",
          })
          .subscribe((update: any) => {
            if (update.result && isMounted) {
              setData(update.result);
            }
          });
      } catch (err) {
        console.error("Live query error:", err);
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
