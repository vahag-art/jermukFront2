import { getData, createData, updateData, deleteData } from "@/helpers/db.js";

export default async function handler(req, res) {
  const { method, query } = req;
  const { id } = query; // Capture the galleries ID from the query string

  switch (method) {
    case "GET":
      try {
        if (id) {
          // Fetch a single galleries by ID
          const galleries = await getData(`/galleries/${id}`);
          if (!galleries) return res.status(404).json({ message: "galleries not found" });
          return res.status(200).json(galleries);
        }
        // Fetch all galleries
        const galleries = await getData("/galleries");
        return res.status(200).json(galleries);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    case "POST":
      try {
        const newgalleries = await createData("/galleries", req.body);
        return res.status(201).json(newgalleries);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    case "PUT":
      try {
        if (!id) return res.status(400).json({ message: "galleries ID is required" });
        const updatedgalleries = await updateData(`/galleries/${id}`, req.body);
        return res.status(200).json(updatedgalleries);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    case "DELETE":
      try {
        if (!id) return res.status(400).json({ message: "galleries ID is required" });
        const deletedgalleries = await deleteData(`/galleries/${id}`);
        return res.status(200).json({ message: "galleries deleted successfully", deletedgalleries });
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    default:
      res.setHeader("Allow", ["GET", "POST", "PUT", "DELETE"]);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}