import { z } from "zod";

/**
 * Validation schema for Color entity
 */
export const colorSchema = z.object({
  color_id: z.number().optional(),
  name: z.string().min(1, "Name is required").max(100),
  code: z.string().min(1, "Code is required").max(50),
  hex_value: z
    .string()
    .min(1, "Color is required")
    .regex(/^#[0-9A-Fa-f]{6}$/, "Invalid hex color format"),
  state: z.enum(["A", "P"]).default("A"),
  note: z.string().max(255).optional().nullable(),
  pcode: z
    .string()
    .length(3, "Priority code must be exactly 3 characters")
    .regex(/^[A-Z0-9]{3}$/, "Priority code must be 3 uppercase alphanumeric characters"),
  mycar_color: z.string().min(1, "MyCar color is required").max(100),
});

export type ColorFormData = z.infer<typeof colorSchema>;

/**
 * Color entity type (as returned from API)
 */
export interface Color {
  color_id: number;
  name: string;
  code: string;
  hex_value: string;
  state: "A" | "P";
  state_name: string;
  note: string | null;
  pcode: string;
  mycar_color: string;
}

/**
 * Color query columns
 */
export const colorColumns = [
  "color_id",
  "name",
  "code",
  "hex_value",
  "state",
  "state_name",
  "note",
  "pcode",
  "mycar_color",
] as const;
