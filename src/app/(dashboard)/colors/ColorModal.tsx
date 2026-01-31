"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSave } from "@/hooks/useMutation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { colorSchema, type ColorFormData, type Color } from "@/lib/validations/color";
import { cn } from "@/lib/utils";

interface ColorModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  color: Color | null;
}

export function ColorModal({ open, onClose, onSuccess, color }: ColorModalProps) {
  const isEditing = !!color;

  const form = useForm<ColorFormData>({
    resolver: zodResolver(colorSchema),
    defaultValues: {
      state: "A",
    },
  });

  const saveMutation = useSave<ColorFormData>("ap/color", {
    invalidateKeys: ["ap/color$list"],
    onSuccess: () => {
      onSuccess();
      form.reset();
    },
  });

  // Reset form when modal opens with color data
  useEffect(() => {
    if (open) {
      if (color) {
        form.reset({
          color_id: color.color_id,
          name: color.name,
          code: color.code,
          hex_value: color.hex_value,
          state: color.state,
          note: color.note,
          pcode: color.pcode,
          mycar_color: color.mycar_color,
        });
      } else {
        form.reset({
          state: "A",
          hex_value: "#FFFFFF",
        });
      }
    }
  }, [open, color, form]);

  const handleSubmit = form.handleSubmit(async (data) => {
    await saveMutation.mutateAsync(data);
  });

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-background rounded-lg shadow-xl w-full max-w-md mx-4">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold">
            {isEditing ? "Edit Color" : "Add Color"}
          </h2>
          <button
            onClick={onClose}
            className="p-1 rounded hover:bg-muted"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name">
              Name <span className="text-red-500">*</span>
            </Label>
            <Input
              id="name"
              {...form.register("name")}
              className={cn(form.formState.errors.name && "border-red-500")}
            />
            {form.formState.errors.name && (
              <p className="text-sm text-red-500">{form.formState.errors.name.message}</p>
            )}
          </div>

          {/* Code */}
          <div className="space-y-2">
            <Label htmlFor="code">
              Code <span className="text-red-500">*</span>
            </Label>
            <Input
              id="code"
              {...form.register("code")}
              className={cn(form.formState.errors.code && "border-red-500")}
            />
            {form.formState.errors.code && (
              <p className="text-sm text-red-500">{form.formState.errors.code.message}</p>
            )}
          </div>

          {/* Color picker */}
          <div className="space-y-2">
            <Label htmlFor="hex_value">
              Color <span className="text-red-500">*</span>
            </Label>
            <div className="flex gap-2">
              <input
                type="color"
                id="hex_value_picker"
                value={form.watch("hex_value") || "#FFFFFF"}
                onChange={(e) => form.setValue("hex_value", e.target.value.toUpperCase())}
                className="h-10 w-14 p-1 rounded border cursor-pointer"
              />
              <Input
                id="hex_value"
                {...form.register("hex_value")}
                placeholder="#FFFFFF"
                className={cn("flex-1", form.formState.errors.hex_value && "border-red-500")}
              />
            </div>
            {form.formState.errors.hex_value && (
              <p className="text-sm text-red-500">{form.formState.errors.hex_value.message}</p>
            )}
          </div>

          {/* Status */}
          <div className="space-y-2">
            <Label>Status</Label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  value="A"
                  {...form.register("state")}
                  className="w-4 h-4"
                />
                <span>Active</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  value="P"
                  {...form.register("state")}
                  className="w-4 h-4"
                />
                <span>Passive</span>
              </label>
            </div>
          </div>

          {/* Note */}
          <div className="space-y-2">
            <Label htmlFor="note">Note</Label>
            <textarea
              id="note"
              {...form.register("note")}
              rows={2}
              className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            />
          </div>

          {/* Priority Code */}
          <div className="space-y-2">
            <Label htmlFor="pcode">
              Priority Code <span className="text-red-500">*</span>
            </Label>
            <Input
              id="pcode"
              {...form.register("pcode")}
              maxLength={3}
              placeholder="XXX"
              className={cn("w-24", form.formState.errors.pcode && "border-red-500")}
            />
            {form.formState.errors.pcode && (
              <p className="text-sm text-red-500">{form.formState.errors.pcode.message}</p>
            )}
          </div>

          {/* MyCar Color */}
          <div className="space-y-2">
            <Label htmlFor="mycar_color">
              MyCar Color <span className="text-red-500">*</span>
            </Label>
            <Input
              id="mycar_color"
              {...form.register("mycar_color")}
              className={cn(form.formState.errors.mycar_color && "border-red-500")}
            />
            {form.formState.errors.mycar_color && (
              <p className="text-sm text-red-500">{form.formState.errors.mycar_color.message}</p>
            )}
          </div>

          {/* Error message */}
          {saveMutation.isError && (
            <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md text-sm text-red-800 dark:text-red-200">
              {saveMutation.error?.message || "Failed to save color"}
            </div>
          )}

          {/* Footer */}
          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={saveMutation.isPending}>
              {saveMutation.isPending ? "Saving..." : "Save"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
