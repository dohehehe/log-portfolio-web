import { isAdminUser } from "@/lib/auth/constants";
import { createSupabaseAuthServerClient } from "@/lib/supabase/server";
import AccessDenied from "@/components/admin/AccessDenied";
import WorkLogEditForm from "@/components/admin/WorkLogEditForm";
import LoginForm from "@/components/admin/LoginForm";

export const metadata = {
  title: "Edit work_log | Admin",
  robots: { index: false, follow: false },
};

export default async function AdminEditPage({ params }) {
  const { id } = await params;
  const supabase = await createSupabaseAuthServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user && !isAdminUser(user)) {
    return <AccessDenied />;
  }

  if (isAdminUser(user)) {
    return <WorkLogEditForm id={id} />;
  }

  return <LoginForm />;
}
