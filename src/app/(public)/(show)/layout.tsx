import { LandingFooter } from '@/components/layouts/LandingFooter';
import { LandingHeader } from '@/components/layouts/LandingHeader';
import { createServerSupabaseClient } from '@/lib/utils/supabase/server';

export default async function PublicLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  return (
    <div
      id="landing-scroll"
      className="text-ink h-dvh overflow-y-auto bg-[#FBFBF9]"
    >
      <div className="flex min-h-full flex-col">
        <LandingHeader isLoggedIn={!!user} />
        <div className="flex-1">{children}</div>
        <LandingFooter />
      </div>
    </div>
  );
}
