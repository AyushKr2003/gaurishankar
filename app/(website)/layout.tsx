import { Footer } from "@/components/layout/Footer";
import { FloatingQuickActions } from "@/components/layout/FloatingQuickActions";
import { Header } from "@/components/layout/Header";
import { LanguageProvider } from "@/src/i18n/LanguageProvider";
import { getLiveDarshanVideo } from "@/src/lib/youtube";

export const revalidate = 300;

export default async function WebsiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const liveDarshanVideo = await getLiveDarshanVideo();

  return (
    <LanguageProvider>
      <Header liveDarshanVideo={liveDarshanVideo} />
      <main>{children}</main>
      <Footer />
      <FloatingQuickActions liveDarshanVideo={liveDarshanVideo} />
    </LanguageProvider>
  );
}
