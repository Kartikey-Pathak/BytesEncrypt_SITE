import { Suspense } from "react";
import { getAdminSession } from "@/lib/auth";
import { isCloudinaryConfigured } from "@/lib/cloudinary";
import { getAllowedIframeDomains } from "@/lib/validators";
import AdminLoginForm from "@/components/admin/AdminLoginForm";
import AdminDashboard from "@/components/admin/AdminDashboard";

export const metadata = {
  title: "Admin Portal | Bytes Encrypt",
  description: "Secure blog management dashboard for Bytes Encrypt.",
  robots: {
    index: false,
    follow: false,
  },
};

async function AdminGate() {
  const session = await getAdminSession();

  if (!session) {
    return <AdminLoginForm />;
  }

  return (
    <AdminDashboard
      initialAdmin={session}
      cloudinaryConfigured={isCloudinaryConfigured()}
      allowedIframeDomains={getAllowedIframeDomains()}
    />
  );
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F5F8FD] flex items-center justify-center text-sm text-[#5D687D]">
          Loading admin console...
        </div>
      }
    >
      <AdminGate />
    </Suspense>
  );
}
