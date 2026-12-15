import { getData, createData, updateData, deleteData } from "@/helpers/db.js";

export default async function handler(req, res) {
  const { method, query } = req;
  const { id, alias } = query;

  switch (method) {
    case "GET":
      try {
        if (id) {
          // Fetch by ID
          const facility = await getData(`/facilities/${id}`);
          if (!facility) return res.status(404).json({ message: "Facility not found" });
          return res.status(200).json(facility);
        }

        if (query.alias) {
          // Fetch by alias
          const facility = await getData(`/facilities/alias/${query.alias}`);
          if (!facility) return res.status(404).json({ message: "Facility not found" });
          return res.status(200).json(facility);
        }

        // Fetch all
        const facilities = await getData("/facilities");
        return res.status(200).json(facilities);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    case "POST":
      try {
        const newFacility = await createData("/facilities", req.body);
        return res.status(201).json(newFacility);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    case "PUT":
      try {
        if (!id) return res.status(400).json({ message: "Facility ID is required" });
        const updatedFacility = await updateData(`/facilities/${id}`, req.body);
        return res.status(200).json(updatedFacility);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    case "DELETE":
      try {
        if (!id) return res.status(400).json({ message: "Facility ID is required" });
        const deletedFacility = await deleteData(`/facilities/${id}`);
        return res.status(200).json({ message: "Facility deleted successfully", deletedFacility });
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    default:
      res.setHeader("Allow", ["GET", "POST", "PUT", "DELETE"]);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}