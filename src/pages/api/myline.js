import { getData, createData, updateData, deleteData } from "@/helpers/db.js";

export default async function handler(req, res) {
  const { method, query } = req;
  const { id } = query; // Capture the myline ID from the query string

  switch (method) {
    case "GET":
      try {
        if (id) {
          // Fetch a single myline by ID
          const myline = await getData(`/myline/${id}`);
          if (!myline) return res.status(404).json({ message: "myline not found" });
          return res.status(200).json(myline);
        }
        // Fetch all myline
        const myline = await getData("/myline");
        return res.status(200).json(myline);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    case "POST":
      try {
        const newmyline = await createData("/myline", req.body);
        return res.status(201).json(newmyline);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    case "PUT":
      try {
        if (!id) return res.status(400).json({ message: "myline ID is required" });
        const updatedmyline = await updateData(`/myline/${id}`, req.body);
        return res.status(200).json(updatedmyline);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    case "DELETE":
      try {
        if (!id) return res.status(400).json({ message: "myline ID is required" });
        const deletedmyline = await deleteData(`/myline/${id}`);
        return res.status(200).json({ message: "myline deleted successfully", deletedmyline });
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    default:
      res.setHeader("Allow", ["GET", "POST", "PUT", "DELETE"]);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}