"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import AdminDataTables from "@/components/admin/AdminDataTables";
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

      <div className={styles.actions}>
        <Link className={styles.createButton} href="/admin/create">
          work_log 생성
        </Link>
        <Link className={styles.createButton} href="/admin/banner/create">
          banner 생성
        </Link>
      </div>

      <AdminDataTables />
    </div>
  );
}
