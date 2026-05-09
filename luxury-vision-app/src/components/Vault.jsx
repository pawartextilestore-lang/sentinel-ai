import React from "react";
import { Shield, Trash2, Copy, Check } from "lucide-react";
import { useState } from "react";

export default function Vault({ vaultItems }) {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopyPrompt = (prompt) => {
    navigator.clipboard.writeText(prompt);
    setCopiedId(prompt);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-hero-bg pt-20 pb-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-end mb-12 border-b border-border pb-8">
          <div>
            <h2 className="text-xs uppercase tracking-[0.2em] text-primary font-bold mb-2 flex items-center gap-2">
              <Shield size={14} /> Session Vault
            </h2>
            <h1 className="text-[clamp(2.5rem,6vw,4rem)] font-bold leading-tight text-foreground">
              Distilled <span className="text-primary">Intelligence</span>
            </h1>
          </div>
          <div className="flex gap-3 text-xs uppercase tracking-widest text-primary font-bold">
            <Shield size={14} /> Local Encryption Active
          </div>
        </div>

        {/* Vault Grid */}
        {vaultItems.length === 0 ? (
          <div className="text-center py-32">
            <Shield className="mx-auto text-muted-foreground/40 mb-6" size={64} />
            <p className="text-muted-foreground text-lg mb-2">
              Vault is empty
            </p>
            <p className="text-muted-foreground/60 text-sm">
              Upload images in the Neural Lab to distill aesthetic intelligence
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vaultItems.map((item, index) => (
              <div
                key={index}
                className="group bg-secondary/50 border border-border hover:border-primary/30 rounded-xl overflow-hidden transition-all hover:bg-secondary/80"
              >
                {/* Image Preview */}
                {item.imagePreview && (
                  <div className="h-48 overflow-hidden bg-black/30">
                    <img
                      src={item.imagePreview}
                      alt="Vault item"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}

                {/* Content */}
                <div className="p-6 flex flex-col h-full">
                  <p className="text-xs text-primary/60 mb-4 uppercase tracking-wider">
                    {item.timestamp}
                  </p>
                  <p className="text-sm font-light text-foreground/80 leading-relaxed mb-4 flex-grow line-clamp-4">
                    {item.prompt}
                  </p>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleCopyPrompt(item.prompt)}
                      className="flex-1 flex items-center justify-center gap-2 py-2 px-3 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg text-xs uppercase tracking-wider font-semibold transition-all"
                    >
                      {copiedId === item.prompt ? (
                        <Check size={14} />
                      ) : (
                        <Copy size={14} />
                      )}
                      {copiedId === item.prompt ? "Copied" : "Copy"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
