import { uploadImage } from "@/helpers/cloudinary";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    const { image } = req.body;
    if (!image) return res.status(400).json({ error: "No image provided" });

    const uploadedImageUrl = await uploadImage(image);
    return res.status(200).json({ url: uploadedImageUrl });
  } catch (error) {
    return res.status(500).json({ error: "Image upload failed" });
  }
}