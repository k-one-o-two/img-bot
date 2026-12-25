import dotenv from "dotenv";
dotenv.config();
export const settings = {
    token: process.env.TOKEN,
    adminGroup: process.env.ADMIN_GROUP_ID,
    photoChannel: process.env.PHOTO_CHANNEL,
    phone: process.env.PHONE,
    phoneCode: process.env.P_CODE,
    password: process.env.PASS,
    apiId: process.env.API_ID,
    apiHash: process.env.API_HASH,
    uri: process.env.URI,
    // year shown in contest captions ("Best of <year> contest"); voting may
    // happen the following year, so this is set explicitly
    contestYear: process.env.CONTEST_YEAR || new Date().getFullYear().toString(),
    interval: 1000 * 60 * 10,
    // interval: 1000 * 60 * 30,
};
//# sourceMappingURL=settings.js.map