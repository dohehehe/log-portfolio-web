"use client";

import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import styles from "./AdminDashboard.module.css";

export default function AdminDashboard({ user }) {
  const router = useRouter();

  async function handleLogout() {
    const supabase = createSupabaseBrowserClient();
    await supabase.auth.signOut();
    router.refresh();
  }

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Admin</h1>
          <p className={styles.email}>{user.email}</p>
        </div>
        <button
          className={styles.logoutButton}
          type="button"
          onClick={handleLogout}
        >
          로그아웃
        </button>
      </div>

      <p className={styles.content}>
        관리자 페이지에 접속했습니다. 로그 작성 및 관리 기능은 이후 추가할 수
        있습니다.
      </p>
    </div>
  );
}
