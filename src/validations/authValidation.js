const { z } = require('zod');

const loginRegisterSchema = z.object({
    username: z.string().min(1, "Username is required"),
    password: z.string().min(1, "Password is required"),
});

module.exports = { loginRegisterSchema };