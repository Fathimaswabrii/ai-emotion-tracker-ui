import Header from "@/components/Header";
import ChatSection from "@/components/ChatSection";
import EmotionSection from "@/components/EmotionSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#f6f8f7] to-[#a7d6c2]">
      <Header />

      <div className="flex flex-col items-center pt-8 sm:pt-12 md:pt-16 pb-16 sm:pb-24 md:pb-32 px-2">
        <ChatSection />
        <div className="mt-12 sm:mt-16 md:mt-20 lg:mt-28">
          <EmotionSection />
        </div>
      </div>
    </main>
  );
}