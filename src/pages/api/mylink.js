import { getData, createData, updateData, deleteData } from "@/helpers/db.js";

export default async function handler(req, res) {
  const { method, query } = req;
  const { id } = query;

  switch (method) {
    case "GET":
      try {
        if (query.alias) {
          const room = await getData(`/mylink/alias/${query.alias}`);
          if (!room) return res.status(404).json({ message: "Mylink not found" });
          return res.status(200).json(room);
        }


        if (id) {
          // Fetch a single mylinkmylink by ID
          const mylink = await getData(`/mylink/${id}`);
          if (!mylink) return res.status(404).json({ message: "Mylink not found" });
          return res.status(200).json(mylink);
        }
        // Fetch all mylinks
        const mylinks = await getData("/mylink");
        return res.status(200).json(mylinks);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    case "POST":
      try {
        const newMylink = await createData("/mylink", req.body);
        return res.status(201).json(newMylink);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    case "PUT":
      try {
        if (!id) return res.status(400).json({ message: "Mylink ID is required" });
        const updatedMylink = await updateData(`/mylink/${id}`, req.body);
        return res.status(200).json(updatedMylink);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    case "DELETE":
      try {
        if (!id) return res.status(400).json({ message: "Mylink ID is required" });
        const deletedMylink = await deleteData(`/mylink/${id}`);
        return res.status(200).json({ message: "Mylink deleted successfully", deletedMylink });
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    default:
      res.setHeader("Allow", ["GET", "POST", "PUT", "DELETE"]);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}