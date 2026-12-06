import z from  "zod";

export const registerSchema=z.object({
    name:z.string().min(3,"The name must be minimum of 3 characters"),
    email:z.string(),
    password:z.string().min(6,"the password must be minimum of 6 charcters"),
    age:z.coerce.number().min(18,"the age must be minimum 18"),
})