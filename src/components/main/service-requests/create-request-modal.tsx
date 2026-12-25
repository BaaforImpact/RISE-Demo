
"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import type { RequestPriority, ServiceRequest } from "./data";

interface CreateRequestModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (
    request: Omit<ServiceRequest, "id" | "date" | "status">
  ) => void;
}

const initialForm = {
  equipment: "",
  equipmentId: "",
  location: "",
  reportedBy: "",
  priority: "Medium" as RequestPriority,
  description: "",
};

export default function CreateRequestModal({
  open,
  onOpenChange,
  onCreate,
}: CreateRequestModalProps) {
  const [form, setForm] = useState(initialForm);
  const [attachment, setAttachment] = useState("");

  const updateField = (
    field: keyof typeof initialForm,
    value: string
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    onCreate(form);
    setForm(initialForm);
    setAttachment("");
    onOpenChange(false);
  };

  const handleClose = (nextOpen: boolean) => {
    if (!nextOpen) {
      setForm(initialForm);
      setAttachment("");
    }

    onOpenChange(nextOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            Create Service Request
          </DialogTitle>

          <DialogDescription>
            Submit a maintenance or repair request for industrial equipment.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Equipment information */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-800 dark:text-white">
              Equipment Information
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="equipment">Equipment Name</Label>
                <Input
                  id="equipment"
                  placeholder="e.g. Hydraulic Pump"
                  value={form.equipment}
                  onChange={(event) =>
                    updateField("equipment", event.target.value)
                  }
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="equipmentId">Equipment ID</Label>
                <Input
                  id="equipmentId"
                  placeholder="e.g. HP-042"
                  value={form.equipmentId}
                  onChange={(event) =>
                    updateField("equipmentId", event.target.value)
                  }
                  required
                />
              </div>

              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="location">Location / Facility</Label>
                <Input
                  id="location"
                  placeholder="e.g. North Industrial Plant"
                  value={form.location}
                  onChange={(event) =>
                    updateField("location", event.target.value)
                  }
                  required
                />
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 dark:border-gray-800" />

          {/* Request information */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-800 dark:text-white">
              Request Information
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="reportedBy">Reported By</Label>
                <Input
                  id="reportedBy"
                  placeholder="Enter reporter's name"
                  value={form.reportedBy}
                  onChange={(event) =>
                    updateField("reportedBy", event.target.value)
                  }
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="priority">Priority Level</Label>
                <select
                  id="priority"
                  value={form.priority}
                  onChange={(event) =>
                    updateField("priority", event.target.value)
                  }
                  className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-3 text-sm text-gray-800 outline-none focus:border-brand-500 dark:border-gray-700 dark:text-white"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </select>
              </div>

              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="description">Issue Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe the equipment issue, symptoms and required maintenance..."
                  value={form.description}
                  onChange={(event) =>
                    updateField("description", event.target.value)
                  }
                  rows={4}
                  required
                />
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 dark:border-gray-800" />

          {/* Attachment */}
          <div className="space-y-2">
            <Label htmlFor="attachment">
              Attachments <span className="text-gray-400">(Optional)</span>
            </Label>

            <Input
              id="attachment"
              type="file"
              accept="image/*,.pdf"
              onChange={(event) =>
                setAttachment(event.target.files?.[0]?.name ?? "")
              }
            />

            {attachment && (
              <p className="text-xs text-gray-500">
                Selected file: {attachment}
              </p>
            )}

            <p className="text-xs text-gray-500 dark:text-gray-400">
              Upload an equipment photo or supporting PDF document.
            </p>
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleClose(false)}
            >
              Cancel
            </Button>

            <Button type="submit">
              Submit Request
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
