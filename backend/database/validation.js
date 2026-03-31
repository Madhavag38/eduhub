const { z } = require("zod");
const userValidationSchema = z.object({
    email: z.email("Invalid email address"),
    password: z.string()
        .min(8, "Password is too short")
        .regex(/[A-Z]/, "Must contain at least one uppercase character")
        .regex(/[a-z]/, "Must contain at least one lowercase character")
        .regex(/[^a-zA-Z0-9]/, "Must contain at least one special character")
});
module.exports = {
    userValidationSchema
};
