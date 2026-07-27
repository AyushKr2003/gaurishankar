import { Footer } from "@/components/layout/Footer";
import { FloatingQuickActions } from "@/components/layout/FloatingQuickActions";
import { Header } from "@/components/layout/Header";
import { LanguageProvider } from "@/src/i18n/LanguageProvider";

export default function WebsiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <LanguageProvider>
      <Header />
      <main>{children}</main>
      <Footer />
      <FloatingQuickActions />
    </LanguageProvider>
  );
}
