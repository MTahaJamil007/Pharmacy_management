import { z } from 'zod';

export const prescriptionExtractionSchema = z.object({
    patient: z.object({
        firstName: z.string().nullable(),
        lastName:  z.string().nullable(),
        age:       z.number().nullable(),
        contactNo: z.string().nullable(),
    }),
    medications: z.array(z.object({
        name:      z.string(),
        dosage:    z.string().nullable(),
        frequency: z.string().nullable(),
        duration:  z.string().nullable(),
        units:     z.number().nullable(),
    })),
    confidence: z.number().min(0).max(1),
    notes: z.string().nullable(),
});
