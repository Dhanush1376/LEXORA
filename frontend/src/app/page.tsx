import ChatInterface from "@/components/ChatInterface";
import RightPanel from "@/components/RightPanel";

export default function Home() {
  return (
    <main className="flex h-screen w-full overflow-hidden bg-beige-50">
      <ChatInterface />
      <RightPanel />
    </main>
  );
}
