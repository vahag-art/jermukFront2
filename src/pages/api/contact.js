import { getData, createData, updateData, deleteData } from "@/helpers/db.js";

export default async function handler(req, res) {
  const { method, query } = req;
  const { id } = query; // Capture the contacts ID from the query string

  switch (method) {
    case "GET":
      try {
        if (id) {
          // Fetch a single contacts by ID
          const contacts = await getData(`/contacts/${id}`);
          if (!contacts) return res.status(404).json({ message: "contacts not found" });
          return res.status(200).json(contacts);
        }
        // Fetch all contacts
        const contacts = await getData("/contacts");
        return res.status(200).json(contacts);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    case "POST":
      try {
        const newcontacts = await createData("/contacts", req.body);
        return res.status(201).json(newcontacts);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    case "PUT":
      try {
        if (!id) return res.status(400).json({ message: "contacts ID is required" });
        const updatedcontacts = await updateData(`/contacts/${id}`, req.body);
        return res.status(200).json(updatedcontacts);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    case "DELETE":
      try {
        if (!id) return res.status(400).json({ message: "contacts ID is required" });
        const deletedcontacts = await deleteData(`/contacts/${id}`);
        return res.status(200).json({ message: "contacts deleted successfully", deletedcontacts });
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    default:
      res.setHeader("Allow", ["GET", "POST", "PUT", "DELETE"]);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}