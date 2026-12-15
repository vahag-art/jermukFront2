import { getData, createData, updateData, deleteData } from "@/helpers/db.js";

export default async function handler(req, res) {
  const { method, query } = req;
  const { id } = query; // Capture the Rstring section ID from the query string

  switch (method) {
    case "GET":
      try {
        if (id) {
          // Fetch a single rstring by ID
          const rstring = await getData(`/rstring/${id}`);
          if (!rstring) return res.status(404).json({ message: "rstring not found" });
          return res.status(200).json(rstring);
        }
        // Fetch all rstring
        const rstring = await getData("/rstring");
        return res.status(200).json(rstring);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    case "POST":
      try {
        // Ensure only one Rstring section exists
        const existingRstring = await getData("/rstring");
        if (existingRstring.length > 0) {
          return res.status(400).json({ message: "Rstring section already exists. Use PUT to update." });
        }

        const newRstring = await createData("/rstring", req.body);
        return res.status(201).json(newRstring);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    case "PUT":
      try {
        if (!id) return res.status(400).json({ message: "Rstring section ID is required" });
        const updatedRstring = await updateData(`/rstring/${id}`, req.body);
        return res.status(200).json(updatedRstring);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    case "DELETE":
      try {
        if (!id) return res.status(400).json({ message: "Rstring section ID is required" });
        const deletedRstring = await deleteData(`/rstring/${id}`);
        return res.status(200).json({ message: "Rstring section deleted successfully", deletedRstring });
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    default:
      res.setHeader("Allow", ["GET", "POST", "PUT", "DELETE"]);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}