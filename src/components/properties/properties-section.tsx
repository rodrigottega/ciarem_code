"use client";

import React, { useState } from "react";
import { useApp } from "@/lib/store";
import { useToast } from "@/components/ui/toast";
import { formatCurrency } from "@/lib/utils";
import type { Property } from "@/types";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Plus,
  Upload,
  LayoutGrid,
  List,
  Home,
  Ruler,
  Bed,
  Bath,
  MoreHorizontal,
  Pencil,
  Trash2,
  ImagePlus,
  CheckCircle2,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function generateId() {
  return `prop-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

const emptyForm = {
  address: "",
  city: "",
  price: "",
  sqMeters: "",
  bedrooms: "2",
  bathrooms: "1",
  status: "available" as Property["status"],
};

type FormData = typeof emptyForm;

function statusBadge(status: Property["status"]) {
  switch (status) {
    case "available":
      return (
        <Badge variant="outline" className="border-green-500 text-green-600">
          Available
        </Badge>
      );
    case "reserved":
      return (
        <Badge variant="outline" className="border-yellow-500 text-yellow-600">
          Reserved
        </Badge>
      );
    case "sold":
      return (
        <Badge variant="secondary" className="text-muted-foreground">
          Sold
        </Badge>
      );
  }
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function PropertiesSection() {
  const { properties, setProperties } = useApp();
  const { toast } = useToast();

  // View toggle
  const [view, setView] = useState<"grid" | "table">("grid");

  // Add / Edit dialog
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormData>(emptyForm);

  // CSV import dialog
  const [csvOpen, setCsvOpen] = useState(false);
  const [csvProgress, setCsvProgress] = useState(0);
  const [csvDone, setCsvDone] = useState(false);
  const [csvImporting, setCsvImporting] = useState(false);

  // Delete confirmation
  const [deleteId, setDeleteId] = useState<string | null>(null);

  // ------- Form helpers -------
  function openAdd() {
    setEditingId(null);
    setForm(emptyForm);
    setDialogOpen(true);
  }

  function openEdit(property: Property) {
    setEditingId(property.id);
    setForm({
      address: property.address,
      city: property.city,
      price: String(property.price),
      sqMeters: String(property.sqMeters),
      bedrooms: String(property.bedrooms),
      bathrooms: String(property.bathrooms),
      status: property.status,
    });
    setDialogOpen(true);
  }

  function handleSave() {
    const payload: Property = {
      id: editingId ?? generateId(),
      image: "",
      price: Number(form.price) || 0,
      address: form.address,
      city: form.city,
      sqMeters: Number(form.sqMeters) || 0,
      bedrooms: Number(form.bedrooms),
      bathrooms: Number(form.bathrooms),
      status: form.status,
    };

    if (editingId) {
      setProperties((prev) =>
        prev.map((p) => (p.id === editingId ? { ...p, ...payload } : p))
      );
      toast({ title: "Property updated", description: `${payload.address} has been updated.` });
    } else {
      setProperties((prev) => [payload, ...prev]);
      toast({ title: "Property added", description: `${payload.address} has been added.` });
    }

    setDialogOpen(false);
  }

  // ------- CSV import simulation -------
  function openCsvImport() {
    setCsvOpen(true);
    setCsvProgress(0);
    setCsvDone(false);
    setCsvImporting(false);
  }

  function startCsvImport() {
    setCsvImporting(true);
    setCsvProgress(0);

    const interval = setInterval(() => {
      setCsvProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setCsvDone(true);
          setCsvImporting(false);

          // Add mock imported properties
          const imported: Property[] = [
            {
              id: generateId(),
              image: "",
              price: 520000,
              address: "1500 Ocean Dr, Unit 905",
              city: "Miami Beach",
              sqMeters: 105,
              bedrooms: 2,
              bathrooms: 2,
              status: "available",
            },
            {
              id: generateId(),
              image: "",
              price: 340000,
              address: "8200 NW 41st St, Unit 310",
              city: "Doral",
              sqMeters: 78,
              bedrooms: 2,
              bathrooms: 1,
              status: "available",
            },
            {
              id: generateId(),
              image: "",
              price: 890000,
              address: "500 Brickell Key Dr, PH-1",
              city: "Miami",
              sqMeters: 200,
              bedrooms: 3,
              bathrooms: 3,
              status: "available",
            },
          ];
          setProperties((prev) => [...imported, ...prev]);
          return 100;
        }
        return prev + 5;
      });
    }, 150);
  }

  // ------- Delete -------
  function confirmDelete() {
    if (!deleteId) return;
    setProperties((prev) => prev.filter((p) => p.id !== deleteId));
    toast({ title: "Property deleted", description: "The property has been removed." });
    setDeleteId(null);
  }

  // ------- Render -------
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-2xl font-bold tracking-tight text-foreground">
          Properties
        </h2>
        <div className="flex items-center gap-2">
          <Button onClick={openAdd}>
            <Plus className="h-4 w-4" />
            Add Property
          </Button>
          <Button variant="outline" onClick={openCsvImport}>
            <Upload className="h-4 w-4" />
            Import CSV
          </Button>
          <div className="flex items-center rounded-md border border-border">
            <Button
              variant={view === "grid" ? "secondary" : "ghost"}
              size="icon"
              className="rounded-r-none"
              onClick={() => setView("grid")}
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>
            <Button
              variant={view === "table" ? "secondary" : "ghost"}
              size="icon"
              className="rounded-l-none"
              onClick={() => setView("table")}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Grid view */}
      {view === "grid" && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <Card key={property.id} className="overflow-hidden">
              {/* Image placeholder */}
              <div className="flex h-48 items-center justify-center rounded-t-lg bg-muted">
                <Home className="h-12 w-12 text-muted-foreground" />
              </div>

              <CardContent className="p-4">
                <div className="mb-2 flex items-start justify-between">
                  <p className="text-lg font-semibold text-foreground">
                    {formatCurrency(property.price)}
                  </p>
                  {statusBadge(property.status)}
                </div>
                <p className="text-sm text-foreground">{property.address}</p>
                <p className="mb-3 text-sm text-muted-foreground">
                  {property.city}
                </p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Ruler className="h-3.5 w-3.5" />
                    {property.sqMeters} m²
                  </span>
                  <span className="flex items-center gap-1">
                    <Bed className="h-3.5 w-3.5" />
                    {property.bedrooms}
                  </span>
                  <span className="flex items-center gap-1">
                    <Bath className="h-3.5 w-3.5" />
                    {property.bathrooms}
                  </span>
                </div>
              </CardContent>

              <CardFooter className="gap-2 border-t border-border px-4 py-3">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => openEdit(property)}
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Edit
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-destructive hover:text-destructive"
                  onClick={() => setDeleteId(property.id)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {/* Table view */}
      {view === "table" && (
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[60px]">Image</TableHead>
                <TableHead>Address</TableHead>
                <TableHead>City</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Sq. Meters</TableHead>
                <TableHead>Beds</TableHead>
                <TableHead>Baths</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-[60px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {properties.map((property) => (
                <TableRow key={property.id}>
                  <TableCell>
                    <div className="flex h-10 w-10 items-center justify-center rounded bg-muted">
                      <Home className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">
                    {property.address}
                  </TableCell>
                  <TableCell>{property.city}</TableCell>
                  <TableCell>{formatCurrency(property.price)}</TableCell>
                  <TableCell>{property.sqMeters} m²</TableCell>
                  <TableCell>{property.bedrooms}</TableCell>
                  <TableCell>{property.bathrooms}</TableCell>
                  <TableCell>{statusBadge(property.status)}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => openEdit(property)}>
                          <Pencil className="h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-destructive focus:text-destructive"
                          onClick={() => setDeleteId(property.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}

      {/* Add / Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editingId ? "Edit Property" : "Add Property"}
            </DialogTitle>
            <DialogDescription>
              {editingId
                ? "Update the property details below."
                : "Fill in the details for the new property."}
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-2">
            <div className="grid gap-2">
              <Label htmlFor="address">Address</Label>
              <Input
                id="address"
                placeholder="123 Main St, Unit 101"
                value={form.address}
                onChange={(e) =>
                  setForm((f) => ({ ...f, address: e.target.value }))
                }
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="city">City</Label>
              <Input
                id="city"
                placeholder="Miami"
                value={form.city}
                onChange={(e) =>
                  setForm((f) => ({ ...f, city: e.target.value }))
                }
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="price">Price</Label>
                <Input
                  id="price"
                  type="number"
                  placeholder="450000"
                  value={form.price}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, price: e.target.value }))
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="sqMeters">Sq. Meters</Label>
                <Input
                  id="sqMeters"
                  type="number"
                  placeholder="120"
                  value={form.sqMeters}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, sqMeters: e.target.value }))
                  }
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="grid gap-2">
                <Label>Bedrooms</Label>
                <Select
                  value={form.bedrooms}
                  onValueChange={(v) =>
                    setForm((f) => ({ ...f, bedrooms: v }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <SelectItem key={n} value={String(n)}>
                        {n}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label>Bathrooms</Label>
                <Select
                  value={form.bathrooms}
                  onValueChange={(v) =>
                    setForm((f) => ({ ...f, bathrooms: v }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4].map((n) => (
                      <SelectItem key={n} value={String(n)}>
                        {n}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label>Status</Label>
                <Select
                  value={form.status}
                  onValueChange={(v) =>
                    setForm((f) => ({
                      ...f,
                      status: v as Property["status"],
                    }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="available">Available</SelectItem>
                    <SelectItem value="reserved">Reserved</SelectItem>
                    <SelectItem value="sold">Sold</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Simulated image upload zone */}
            <div className="grid gap-2">
              <Label>Image</Label>
              <div className="flex h-28 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/50 text-muted-foreground transition-colors hover:border-primary/50 hover:bg-muted">
                <ImagePlus className="mb-1 h-6 w-6" />
                <p className="text-xs">Click or drag to upload image</p>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* CSV Import Dialog */}
      <Dialog open={csvOpen} onOpenChange={setCsvOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Import Properties from CSV</DialogTitle>
            <DialogDescription>
              Upload a CSV file to bulk-import properties.
            </DialogDescription>
          </DialogHeader>

          {!csvImporting && !csvDone && (
            <div className="space-y-4 py-2">
              <div
                className="flex h-36 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/50 text-muted-foreground transition-colors hover:border-primary/50 hover:bg-muted"
                onClick={startCsvImport}
              >
                <Upload className="mb-2 h-8 w-8" />
                <p className="text-sm font-medium">
                  Drop your CSV file here or click to browse
                </p>
                <p className="text-xs text-muted-foreground">
                  Supports .csv files up to 10MB
                </p>
              </div>
            </div>
          )}

          {csvImporting && (
            <div className="space-y-4 py-4">
              <p className="text-sm text-muted-foreground">
                Processing your file...
              </p>
              <Progress value={csvProgress} />
              <p className="text-xs text-muted-foreground text-center">
                {csvProgress}%
              </p>
            </div>
          )}

          {csvDone && (
            <div className="flex flex-col items-center gap-3 py-6">
              <CheckCircle2 className="h-12 w-12 text-green-500" />
              <p className="text-lg font-semibold text-foreground">
                12 properties imported successfully
              </p>
              <p className="text-sm text-muted-foreground">
                Your property list has been updated.
              </p>
              <Button className="mt-2" onClick={() => setCsvOpen(false)}>
                Done
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog
        open={deleteId !== null}
        onOpenChange={(open) => {
          if (!open) setDeleteId(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              property from your inventory.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={confirmDelete}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
