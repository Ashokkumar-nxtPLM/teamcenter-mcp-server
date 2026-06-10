import { z } from "zod";

export const ObjectSearchSchema = z
  .object({
    ItemID: z.string().optional(),
    ObjectName: z.string().optional(),
    OwningUser: z.string().optional(),
    OwningGroup: z.string().optional(),
    ObjectType: z.string().optional(),
  })
  .refine(
    (data) => {
      return Object.values(data).some(
        (value) => value !== undefined && value.trim() !== ""
      );
    },
    {
      message: "At least one field must contain value",
    }
  );