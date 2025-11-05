'use client'
import EditorModal from "@/components/editor-modal";
import TwitterCard from "@/components/twitter-card";
import { useState } from "react";

export default function Home() {
  const [selectedCard, setSelectedCard] = useState<string | null>(null)

  return (
    <div className="flex items-center justify-center min-h-screen">
      <TwitterCard data={{
        user: {
          isVerified: true,
          name: "Brad",
          lastName: "Moyetones",
          username: "itsbrad",
        }
      }} actions={{
        onCLickCard: () => setSelectedCard("itsbrad")
      }} />
      {selectedCard && <EditorModal cardId={selectedCard} onClose={() => setSelectedCard(null)} />}
    </div>
  );
}
