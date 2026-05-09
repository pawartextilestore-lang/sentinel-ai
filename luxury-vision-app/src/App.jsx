import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import LandingPage from "./components/LandingPage";
import NeuralLab from "./components/NeuralLab";
import Vault from "./components/Vault";

export default function App() {
  const [currentPage, setCurrentPage] = useState("landing");
  const [vaultItems, setVaultItems] = useState([]);

  // Load vault from localStorage on mount
  useEffect(() => {
    const savedVault = localStorage.getItem("lumina_vault");
    if (savedVault) {
      try {
        setVaultItems(JSON.parse(savedVault));
      } catch (err) {
        console.error("Failed to load vault:", err);
      }
    }
  }, []);

  // Save vault to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("lumina_vault", JSON.stringify(vaultItems));
  }, [vaultItems]);

  // Handle new prompt generation
  const handlePromptGenerated = (item) => {
    setVaultItems([item, ...vaultItems]);
  };

  return (
    <div className="bg-hero-bg min-h-screen flex">
      {/* Sidebar Navigation */}
      <Sidebar
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        vaultCount={vaultItems.length}
      />

      {/* Main Content */}
      <main className="flex-1 md:ml-24">
        {currentPage === "landing" && (
          <LandingPage onNavigate={setCurrentPage} />
        )}
        {currentPage === "lab" && (
          <NeuralLab onPromptGenerated={handlePromptGenerated} />
        )}
        {currentPage === "vault" && <Vault vaultItems={vaultItems} />}
      </main>
    </div>
  );
}