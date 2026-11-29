import z from 'zod';

// To validate 24-character ObjectID
export const objectIDSchema = z.string().regex(/^[0-9a-fA-F]{24}$/);
