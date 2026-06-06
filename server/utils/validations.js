import { z } from 'zod';

export const studentSchema = z.object({
  body: z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    rollNumber: z.string().min(1, "Roll number is required"),
    class: z.string().min(1, "Class is required"),
    gender: z.enum(['Male', 'Female', 'Other']),
    dob: z.string().or(z.date()),
    address: z.string().min(5, "Address must be at least 5 characters"),
    parentName: z.string().min(2, "Parent name is required"),
    parentContact: z.string().min(7, "Valid contact is required"),
    image: z.string().url().optional().or(z.literal('')),
  })
});

export const teacherSchema = z.object({
  body: z.object({
    name: z.string().min(2),
    email: z.string().email(),
    subject: z.string().min(2),
    qualification: z.string().min(2),
    experience: z.union([z.string(), z.number()]),
    contact: z.string().min(7),
    image: z.string().url().optional().or(z.literal('')),
  })
});

export const admissionSchema = z.object({
  body: z.object({
    studentName: z.string().min(2),
    parentName: z.string().min(2),
    email: z.string().email(),
    contact: z.string().min(7),
    class: z.string().min(1),
    address: z.string().min(5),
    dob: z.string().or(z.date()),
  })
});

export const contactSchema = z.object({
  body: z.object({
    name: z.string().min(2),
    email: z.string().email(),
    subject: z.string().min(2),
    message: z.string().min(5),
  })
});

export const newsSchema = z.object({
  body: z.object({
    title: z.string().min(5),
    description: z.string().min(10),
    image: z.string().url().optional().or(z.literal('')),
    category: z.string().min(2),
    date: z.string().or(z.date()).optional(),
  })
});

export const gallerySchema = z.object({
  body: z.object({
    title: z.string().min(2),
    image: z.string().min(5), // Could be a Cloudinary URL or a base64 string
    category: z.string().min(2),
  })
});

export const adminLoginSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(6),
  })
});
