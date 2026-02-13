"use client";

import { useEffect } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSave } from "@/hooks/useMutation";
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  FormInput,
  FormTextarea,
  FormRadioGroup,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui";
import { colorSchema, type ColorFormData } from "@/lib/validations/color";
import type { Color } from "@/config/forms/ap/color_list";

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
      hex_value: "#FFFFFF",
    },
  });

  const saveMutation = useSave<ColorFormData>("ap/color", {
    invalidateKeys: ["ap/color$list"],
    onSuccess: () => {
      onSuccess();
      form.reset();
    },
  });

  useEffect(() => {
    if (open) {
      if (color) {
        form.reset({
          color_id: color.color_id,
          name: color.name,
          code: color.code,
          hex_value: color.hex_value || '#FFFFFF',
          state: (color.state as 'A' | 'P') || 'A',
          note: color.note,
          pcode: color.pcode || '',
          mycar_color: color.mycar_color || '',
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
    <Modal isOpen={open} onClose={onClose} size="md">
      <ModalHeader>{isEditing ? "Edit Color" : "Add Color"}</ModalHeader>
      <FormProvider {...form}>
        <form onSubmit={handleSubmit}>
          <ModalBody className="space-y-4">
            <FormInput name="name" label="Name" required placeholder="Color name" />
            <FormInput name="code" label="Code" required placeholder="Color code" />

            {/* Color picker + hex input */}
            <FormField
              name="hex_value"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel required>Color</FormLabel>
                  <FormControl>
                    <div className="flex gap-2">
                      <input
                        type="color"
                        value={field.value || "#FFFFFF"}
                        onChange={(e) => field.onChange(e.target.value.toUpperCase())}
                        className="h-10 w-14 p-1 rounded border border-input bg-background cursor-pointer"
                      />
                      <input
                        {...field}
                        placeholder="#FFFFFF"
                        className="flex h-10 flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormRadioGroup
              name="state"
              label="Status"
              options={[
                { value: "A", label: "Active" },
                { value: "P", label: "Passive" },
              ]}
              direction="horizontal"
            />

            <FormTextarea name="note" label="Note" rows={2} placeholder="Optional note" />
            <FormInput name="pcode" label="Priority Code" required maxLength={3} placeholder="XXX" className="w-24" />
            <FormInput name="mycar_color" label="MyCar Color" required placeholder="MyCar color code" />

            {saveMutation.isError && (
              <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md text-sm text-red-800 dark:text-red-200">
                {saveMutation.error?.message || "Failed to save color"}
              </div>
            )}
          </ModalBody>
          <ModalFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={saveMutation.isPending}>
              {saveMutation.isPending ? "Saving..." : "Save"}
            </Button>
          </ModalFooter>
        </form>
      </FormProvider>
    </Modal>
  );
}
