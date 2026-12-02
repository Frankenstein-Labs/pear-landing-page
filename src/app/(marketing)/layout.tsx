import Footer from "@/components/footer";
import Header from "@/components/header";
import { AosProvider } from "@/components/layout/aos-provider";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <AosProvider>
        <main className="grow">{children}</main>
        <Footer />
      </AosProvider>
    </>
  );
}
