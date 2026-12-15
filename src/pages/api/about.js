import { getData, createData, updateData, deleteData } from "@/helpers/db.js";

export default async function handler(req, res) {
  const { method, query } = req;
  const { id } = query; // Capture the About section ID from the query string

  switch (method) {
    case "GET":
      try {
        if (id) {
          // Fetch a single About section by ID
          const about = await getData(`/about/${id}`);
          if (!about) return res.status(404).json({ message: "About section not found" });
          return res.status(200).json(about);
        }
        // Fetch all About sections (Ideally, there's only one)
        const about = await getData("/about");
        return res.status(200).json(about);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    case "POST":
      try {
        // Ensure only one About section exists
        const existingAbout = await getData("/about");
        if (existingAbout.length > 0) {
          return res.status(400).json({ message: "About section already exists. Use PUT to update." });
        }

        const newAbout = await createData("/about", req.body);
        return res.status(201).json(newAbout);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    case "PUT":
      try {
        if (!id) return res.status(400).json({ message: "About section ID is required" });
        const updatedAbout = await updateData(`/about/${id}`, req.body);
        return res.status(200).json(updatedAbout);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    case "DELETE":
      try {
        if (!id) return res.status(400).json({ message: "About section ID is required" });
        const deletedAbout = await deleteData(`/about/${id}`);
        return res.status(200).json({ message: "About section deleted successfully", deletedAbout });
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    default:
      res.setHeader("Allow", ["GET", "POST", "PUT", "DELETE"]);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}