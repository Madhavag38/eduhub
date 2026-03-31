const USER_JWT_PASSWORD=process.env.USER_JWT_PASSWORD;
const ADMIN_JWT_PASSWORD=process.env.ADMIN_JWT_PASSWORD;
if (!USER_JWT_PASSWORD || !ADMIN_JWT_PASSWORD) {
    throw new Error("JWT secrets are not defined in .env");
}
module.exports={
    USER_JWT_PASSWORD,
    ADMIN_JWT_PASSWORD
}
