"use client";

import { useState } from "react";
import {
  Home,
  Upload,
  Loader2,
  BedDouble,
  Bath,
  Maximize2,
  ImagePlus,
  CheckCircle,
} from "lucide-react";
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
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useApp } from "@/lib/store";
import { sleep, formatCurrency } from "@/lib/utils";
import { initialProperties } from "@/lib/mock-data";

type ImportPhase = "input" | "loading" | "preview";

interface LoadingStep {
  label: string;
  duration: number;
}

const urlSteps: LoadingStep[] = [
  { label: "Validating website...", duration: 1000 },
  { label: "Scanning listings...", duration: 1500 },
  { label: "Extracting properties...", duration: 2000 },
  { label: "Preparing preview...", duration: 1000 },
];

const csvSteps: LoadingStep[] = [
  { label: "Reading CSV file...", duration: 1000 },
  { label: "Parsing rows...", duration: 1500 },
  { label: "Mapping property data...", duration: 1500 },
  { label: "Preparing preview...", duration: 1000 },
];

export function ImportProperties({ onNext }: { onNext: () => void }) {
  const { setProperties } = useApp();
  const [phase, setPhase] = useState<ImportPhase>("input");
  const [url, setUrl] = useState("");
  const [loadingLabel, setLoadingLabel] = useState("");
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [showPhotoDialog, setShowPhotoDialog] = useState(false);
  const [assignedPhotos, setAssignedPhotos] = useState<Set<string>>(new Set());
  const [importMethod, setImportMethod] = useState<"url" | "csv">("url");

  const properties = initialProperties.slice(0, 12);

  async function runLoadingSequence(steps: LoadingStep[]) {
    setPhase("loading");
    const totalDuration = steps.reduce((sum, s) => sum + s.duration, 0);
    let elapsed = 0;

    for (const step of steps) {
      setLoadingLabel(step.label);
      setLoadingProgress(Math.round((elapsed / totalDuration) * 100));
      await sleep(step.duration);
      elapsed += step.duration;
    }
    setLoadingProgress(100);
    await sleep(300);
  }

  async function handleUrlImport() {
    await runLoadingSequence(urlSteps);
    setPhase("preview");
  }

  async function handleCsvUpload() {
    setImportMethod("csv");
    await runLoadingSequence(csvSteps);
    setShowPhotoDialog(true);
  }

  function handlePhotoAssign(propertyId: string) {
    setAssignedPhotos((prev) => new Set(prev).add(propertyId));
  }

  function handlePhotoDialogContinue() {
    setShowPhotoDialog(false);
    setPhase("preview");
  }

  function handleConfirm() {
    setProperties(properties);
    onNext();
  }

  // Loading state
  if (phase === "loading") {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center space-y-6 py-16">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
          <div className="w-full max-w-xs space-y-3 text-center">
            <p className="text-sm font-medium">{loadingLabel}</p>
            <Progress value={loadingProgress} className="h-2" />
            <p className="text-xs text-muted-foreground">
              {loadingProgress}% complete
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Preview state
  if (phase === "preview") {
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Properties imported</CardTitle>
            <CardDescription>
              We found {properties.length} properties. Review them below and
              confirm to continue.
            </CardDescription>
          </CardHeader>
        </Card>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <Card key={property.id} className="overflow-hidden">
              <div className="flex h-36 items-center justify-center bg-muted">
                <Home className="h-10 w-10 text-muted-foreground/40" />
              </div>
              <CardContent className="space-y-2 p-4">
                <p className="text-lg font-semibold">
                  {formatCurrency(property.price)}
                </p>
                <p className="text-sm text-muted-foreground line-clamp-1">
                  {property.address}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  <Badge variant="secondary" className="text-xs font-normal">
                    <Maximize2 className="mr-1 h-3 w-3" />
                    {property.sqMeters} m²
                  </Badge>
                  <Badge variant="secondary" className="text-xs font-normal">
                    <BedDouble className="mr-1 h-3 w-3" />
                    {property.bedrooms}
                  </Badge>
                  <Badge variant="secondary" className="text-xs font-normal">
                    <Bath className="mr-1 h-3 w-3" />
                    {property.bathrooms}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex justify-end">
          <Button onClick={handleConfirm} size="lg">
            Confirm &amp; Continue
          </Button>
        </div>
      </div>
    );
  }

  // Input state
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Import your properties</CardTitle>
          <CardDescription>
            Import listings from your website or upload a CSV file to get
            started.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="url">
            <TabsList className="w-full">
              <TabsTrigger value="url" className="flex-1">
                Website URL
              </TabsTrigger>
              <TabsTrigger value="csv" className="flex-1">
                CSV Upload
              </TabsTrigger>
            </TabsList>

            <TabsContent value="url" className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="website-url">Website URL</Label>
                <Input
                  id="website-url"
                  placeholder="https://yourwebsite.com/listings"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                />
                <p className="text-xs text-muted-foreground">
                  We&apos;ll scan your website and extract property listings
                  automatically.
                </p>
              </div>
              <Button onClick={handleUrlImport} className="w-full">
                Import from website
              </Button>
            </TabsContent>

            <TabsContent value="csv" className="space-y-4 pt-4">
              <button
                type="button"
                onClick={handleCsvUpload}
                className="flex w-full flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-border bg-muted/50 px-6 py-12 text-center transition-colors hover:border-primary/50 hover:bg-muted"
              >
                <Upload className="h-10 w-10 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">
                    Drag and drop your CSV file here
                  </p>
                  <p className="text-xs text-muted-foreground">
                    or click to browse
                  </p>
                </div>
              </button>
              <Button variant="outline" onClick={handleCsvUpload} className="w-full">
                Choose file to upload
              </Button>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Photo assignment dialog for CSV uploads */}
      <Dialog open={showPhotoDialog} onOpenChange={setShowPhotoDialog}>
        <DialogContent className="max-h-[80vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Assign photos to properties</DialogTitle>
            <DialogDescription>
              Optionally upload photos for each property. You can skip this step
              and add them later.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3">
            {properties.slice(0, 6).map((property) => (
              <div
                key={property.id}
                className="flex items-center justify-between gap-3 rounded-lg border border-border p-3"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium truncate">
                    {formatCurrency(property.price)}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {property.address}
                  </p>
                </div>
                {assignedPhotos.has(property.id) ? (
                  <Badge variant="secondary" className="shrink-0">
                    <CheckCircle className="mr-1 h-3 w-3" />
                    Photo added
                  </Badge>
                ) : (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePhotoAssign(property.id)}
                    className="shrink-0"
                  >
                    <ImagePlus className="mr-1 h-3.5 w-3.5" />
                    Upload photo
                  </Button>
                )}
              </div>
            ))}
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={handlePhotoDialogContinue}>
              Skip
            </Button>
            <Button onClick={handlePhotoDialogContinue}>Continue</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
