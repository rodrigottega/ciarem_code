"use client";

import { useState } from "react";
import { FileText, Plus, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { useApp } from "@/lib/store";

const personalityOptions = [
  {
    value: "informal" as const,
    label: "Informal",
    description: "Casual and friendly",
  },
  {
    value: "balanced" as const,
    label: "Balanced",
    description: "Professional yet approachable",
  },
  {
    value: "formal" as const,
    label: "Formal",
    description: "Strictly professional",
  },
];

export function AIAgentConfig({ onNext }: { onNext: () => void }) {
  const { setAgentConfig } = useApp();

  const [personality, setPersonality] = useState<
    "informal" | "balanced" | "formal"
  >("balanced");
  const [documents, setDocuments] = useState<string[]>([
    "Government ID",
    "Proof of income",
    "Bank pre-approval letter",
  ]);
  const [newDocument, setNewDocument] = useState("");
  const [restrictions, setRestrictions] = useState(
    "Do not share pricing information for properties not listed publicly. Never guarantee property availability without confirming with the team first."
  );
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [knowledgeText, setKnowledgeText] = useState("");

  function handleAddDocument() {
    const trimmed = newDocument.trim();
    if (trimmed && !documents.includes(trimmed)) {
      setDocuments([...documents, trimmed]);
      setNewDocument("");
    }
  }

  function handleRemoveDocument(doc: string) {
    setDocuments(documents.filter((d) => d !== doc));
  }

  function handleDocumentKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddDocument();
    }
  }

  function handleFileUpload() {
    const fakeFiles = [
      "company-policies.pdf",
      "pricing-guide.pdf",
      "neighborhood-info.pdf",
      "faq-document.pdf",
    ];
    const nextFile =
      fakeFiles.find((f) => !uploadedFiles.includes(f)) ?? "document.pdf";
    if (!uploadedFiles.includes(nextFile)) {
      setUploadedFiles([...uploadedFiles, nextFile]);
    }
  }

  function handleRemoveFile(file: string) {
    setUploadedFiles(uploadedFiles.filter((f) => f !== file));
  }

  function handleContinue() {
    setAgentConfig({
      personality,
      requiredDocuments: documents,
      restrictions,
      knowledgeBaseFiles: uploadedFiles,
      knowledgeBaseText: knowledgeText,
    });
    onNext();
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Configure your AI agent</CardTitle>
        <CardDescription>
          Set up how your AI assistant communicates with leads. This is
          lightweight and can be adjusted at any time.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        {/* 1. Agent Personality */}
        <div className="space-y-3">
          <Label>Communication style</Label>
          <RadioGroup
            value={personality}
            onValueChange={(v) =>
              setPersonality(v as "informal" | "balanced" | "formal")
            }
            className="space-y-2"
          >
            {personalityOptions.map((option) => (
              <label
                key={option.value}
                className="flex cursor-pointer items-center gap-3 rounded-lg border border-border p-3 transition-colors hover:bg-muted has-[button[data-state=checked]]:border-primary has-[button[data-state=checked]]:bg-primary/5"
              >
                <RadioGroupItem value={option.value} />
                <div>
                  <p className="text-sm font-medium">{option.label}</p>
                  <p className="text-xs text-muted-foreground">
                    {option.description}
                  </p>
                </div>
              </label>
            ))}
          </RadioGroup>
          <p className="text-xs text-muted-foreground">
            This sets the tone for all AI-generated messages to your leads.
          </p>
        </div>

        <Separator />

        {/* 2. Required Documents */}
        <div className="space-y-3">
          <Label>Documents required from leads</Label>
          <div className="flex gap-2">
            <Input
              placeholder="e.g. Tax return"
              value={newDocument}
              onChange={(e) => setNewDocument(e.target.value)}
              onKeyDown={handleDocumentKeyDown}
            />
            <Button
              variant="outline"
              size="icon"
              onClick={handleAddDocument}
              disabled={!newDocument.trim()}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {documents.map((doc) => (
              <Badge key={doc} variant="secondary" className="gap-1 pr-1">
                {doc}
                <button
                  type="button"
                  onClick={() => handleRemoveDocument(doc)}
                  className="ml-1 rounded-sm p-0.5 hover:bg-muted-foreground/20 transition-colors"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
        </div>

        <Separator />

        {/* 3. Restrictions */}
        <div className="space-y-3">
          <Label htmlFor="restrictions">What should the AI NOT do?</Label>
          <Textarea
            id="restrictions"
            placeholder="e.g. Do not share private pricing information, do not guarantee availability..."
            value={restrictions}
            onChange={(e) => setRestrictions(e.target.value)}
            rows={4}
          />
          <p className="text-xs text-muted-foreground">
            Define boundaries so the AI agent stays within your policies.
          </p>
        </div>

        <Separator />

        {/* 4. Knowledge Base */}
        <div className="space-y-4">
          <Label>Help your AI with context</Label>

          {/* Upload files */}
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">Upload files</p>
            <button
              type="button"
              onClick={handleFileUpload}
              className="flex w-full flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border bg-muted/50 px-6 py-8 text-center transition-colors hover:border-primary/50 hover:bg-muted"
            >
              <Upload className="h-8 w-8 text-muted-foreground" />
              <p className="text-xs text-muted-foreground">
                Click to upload files (PDF, DOCX, TXT)
              </p>
            </button>

            {uploadedFiles.length > 0 && (
              <div className="space-y-2">
                {uploadedFiles.map((file) => (
                  <div
                    key={file}
                    className="flex items-center justify-between rounded-lg border border-border p-2.5"
                  >
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{file}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveFile(file)}
                      className="rounded-sm p-1 hover:bg-muted transition-colors"
                    >
                      <X className="h-3.5 w-3.5 text-muted-foreground" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Write context */}
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Write context</p>
            <Textarea
              placeholder="Add any additional context, company info, or instructions that will help the AI respond better..."
              value={knowledgeText}
              onChange={(e) => setKnowledgeText(e.target.value)}
              rows={4}
            />
          </div>
        </div>

        {/* Continue button */}
        <Button className="w-full" size="lg" onClick={handleContinue}>
          Continue
        </Button>
      </CardContent>
    </Card>
  );
}
