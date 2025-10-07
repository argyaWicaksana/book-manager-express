const { z } = require('zod');

const bookCreateUpdateSchema = z.object({
    title: z.string().min(1, "Name is required"),
    author: z.string().min(1, "Name is required"),
    year: z.coerce.number().min(0, "Year must be a positive number"),
});

module.exports = { bookCreateUpdateSchema };
