import { v2 as cloudinary } from "cloudinary";

import { config } from "dotenv";

config();

const hasCloudinaryConfig = Boolean(
  process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET
);

if (hasCloudinaryConfig) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
}

const safeCloudinary = hasCloudinaryConfig
  ? cloudinary
  : {
      uploader: {
        upload: async (file) => ({ secure_url: file }),
      },
    };

export default safeCloudinary;