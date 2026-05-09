import React, { useState, useRef } from "react";
import { Upload, Zap, Copy, Check, Sparkles } from "lucide-react";

export default function NeuralLab({ onPromptGenerated }) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [generatedPrompt, setGeneratedPrompt] = useState("");
  const [copied, setCopied] = useState(false);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError("");
    setIsAnalyzing(true);
    setGeneratedPrompt("");

    try {
      // Preview the image
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImage(event.target?.result);
      };
      reader.readAsDataURL(file);

      // Read file as base64 for Ollama
      const base64Reader = new FileReader();
      base64Reader.onload = async () => {
        const base64Data = base64Reader.result?.split(",")[1];

        try {
          const executeRequest = async (model) => {
            const body = {
              model,
              prompt:
                "You are an elite visual intelligence system analyzing this image for a creative director. Provide a technical master prompt covering: 1) Lighting Physics (temperature, direction, mood), 2) Material DNA (textures, surfaces, finishes), 3) Compositional Framing (focal length, spatial arrangement, perspective). Be concise, poetic, and technical. Format as: LIGHTING: [details] | MATERIALS: [details] | COMPOSITION: [details]",
              stream: false,
              images: [base64Data],
            };

            const response = await fetch("http://localhost:11434/api/generate", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(body),
            });

            const text = await response.text();
            let data = null;
            try {
              data = JSON.parse(text);
            } catch {
              data = null;
            }

            return { response, text, data };
          };

          let model = "llava";
          let { response, text, data } = await executeRequest(model);
          let errorMessage = "Ollama API error";

          if (!response.ok) {
            if (data?.error) {
              errorMessage = data.error;
            } else if (text) {
              errorMessage = text;
            }

            if (errorMessage.includes("requires more system memory")) {
              model = "tinyllama";
              const fallback = await executeRequest(model);
              response = fallback.response;
              text = fallback.text;
              data = fallback.data;
            }
          }

          if (!response.ok) {
            if (data?.error) {
              errorMessage = data.error;
            } else if (text) {
              errorMessage = text;
            }
            throw new Error(errorMessage);
          }

          const prompt = data?.response || "";
          setGeneratedPrompt(prompt);

          // Call parent callback to save to vault
          if (onPromptGenerated) {
            onPromptGenerated({
              prompt,
              timestamp: new Date().toLocaleString(),
              imagePreview: uploadedImage,
            });
          }
        } catch (err) {
          const message = err instanceof Error ? err.message : String(err);
          if (message.includes("requires more system memory")) {
            setError(
              "Ollama model requires more RAM than available. Use a smaller model or free memory before running llava."
            );
          } else if (message.includes("Failed to fetch") || message.includes("NetworkError")) {
            setError(
              "Cannot reach Ollama. Ensure ollama serve is running on localhost:11434."
            );
          } else {
            setError(message || "Neural Engine Offline. Ensure Ollama is running: ollama serve");
          }
          console.error("Ollama error:", err);
        }
      };
      base64Reader.readAsDataURL(file);
    } catch (err) {
      setError("File processing failed. Please try another image.");
      console.error("Upload error:", err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(generatedPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-hero-bg pt-20 pb-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-xs uppercase tracking-[0.2em] text-primary font-bold mb-2 flex items-center gap-2">
            <Sparkles size={14} /> Neural Laboratory
          </h2>
          <h1 className="text-[clamp(2.5rem,6vw,4rem)] font-bold leading-tight text-foreground mb-3">
            Aesthetic <span className="text-primary">Distillation</span>
          </h1>
          <p className="text-muted-foreground text-[clamp(0.875rem,1.5vw,1.125rem)] font-light max-w-2xl">
            Upload visual assets to distill their aesthetic DNA. Our local neural
            engine deconstructs lighting, materials, and composition into
            technical master prompts. Zero-trust privacy—all processing happens
            locally.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="space-y-6">
            <div className="relative">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                disabled={isAnalyzing}
                className="absolute inset-0 opacity-0 cursor-pointer disabled:cursor-not-allowed z-10"
              />
              <div
                className="group relative border border-primary/30 rounded-xl p-16 text-center bg-secondary/50 hover:bg-secondary/80 transition-all cursor-pointer disabled:opacity-50"
                onClick={() => !isAnalyzing && fileInputRef.current?.click()}
              >
                {!isAnalyzing ? (
                  <>
                    <Upload
                      className="mx-auto mb-4 text-primary/60 group-hover:text-primary transition-colors"
                      size={48}
                      strokeWidth={1}
                    />
                    <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold mb-2">
                      Upload Asset
                    </p>
                    <p className="text-xs text-muted-foreground/70">
                      Drop image or click to browse
                    </p>
                  </>
                ) : (
                  <>
                    <Zap
                      className="mx-auto text-primary mb-4 animate-pulse"
                      size={48}
                    />
                    <p className="text-xs uppercase tracking-[0.2em] text-primary font-bold animate-pulse">
                      Processing Neural Analysis...
                    </p>
                  </>
                )}
              </div>
            </div>

            {/* Image Preview */}
            {uploadedImage && (
              <div className="rounded-xl border border-border overflow-hidden bg-black/30">
                <img
                  src={uploadedImage}
                  alt="Uploaded asset"
                  className="w-full h-64 object-cover"
                />
                <div className="p-4 border-t border-border">
                  <p className="text-xs text-muted-foreground">
                    {new Date().toLocaleTimeString()}
                  </p>
                </div>
              </div>
            )}

            {/* Error Display */}
            {error && (
              <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/30">
                <p className="text-sm text-destructive">{error}</p>
              </div>
            )}
          </div>

          {/* Output Section */}
          <div className="bg-black/40 border border-primary/20 rounded-xl p-8 flex flex-col justify-between h-full">
            <div className="space-y-6">
              <p className="text-xs uppercase tracking-widest text-primary font-bold flex items-center gap-2">
                <Sparkles size={14} /> Master Prompt Output
              </p>
              <div className="min-h-64 p-6 bg-hero-bg/50 rounded-lg border border-border">
                <p className="text-sm font-light leading-relaxed text-foreground/80">
                  {generatedPrompt || (
                    <span className="text-muted-foreground italic">
                      Waiting for visual input to distill...
                    </span>
                  )}
                </p>
              </div>
            </div>

            {/* Copy Button */}
            {generatedPrompt && !isAnalyzing && (
              <button
                onClick={handleCopyPrompt}
                className="mt-8 w-full bg-primary text-primary-foreground py-3 rounded-lg flex items-center justify-center gap-3 font-bold uppercase tracking-[0.1em] text-xs hover:brightness-110 transition-all active:scale-[0.97]"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? "Copied to Clipboard" : "Capture Master Prompt"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
