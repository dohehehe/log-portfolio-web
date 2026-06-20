import { isAdminUser } from "@/lib/auth/constants";
import { createSupabaseAuthServerClient } from "@/lib/supabase/server";
import AccessDenied from "@/components/admin/AccessDenied";
import WorkLogCreateForm from "@/components/admin/WorkLogCreateForm";
import LoginForm from "@/components/admin/LoginForm";

export const metadata = {
  title: "Create work_log | Admin",
  robots: { index: false, follow: false },
};

export default async function AdminCreatePage() {
  const supabase = await createSupabaseAuthServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user && !isAdminUser(user)) {
    return <AccessDenied />;
  }

  if (isAdminUser(user)) {
    return <WorkLogCreateForm />;
  }

  return <LoginForm />;
}
