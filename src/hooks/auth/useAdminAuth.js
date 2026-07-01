"use client";

import { useEffect, useState } from "react";
import { isAdminUser } from "@/lib/auth/constants";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function useAdminAuth() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();

    async function checkAdmin() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      setIsAdmin(isAdminUser(user));
      setLoading(false);
    }

    checkAdmin();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAdmin(isAdminUser(session?.user));
    });

    return () => subscription.unsubscribe();
  }, []);

  return { isAdmin, loading };
}
