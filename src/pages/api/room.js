import { getData, createData, updateData, deleteData } from "@/helpers/db.js";

export default async function handler(req, res) {
  const { method, query } = req;
  const { id } = query; // Capture the room ID from the query string

  switch (method) {
    case "GET":
      try {
        if (query.alias) {
          const room = await getData(`/rooms/alias/${query.alias}`);
          if (!room) return res.status(404).json({ message: "Room not found" });
          return res.status(200).json(room);
        }
    
        if (id) {
          const room = await getData(`/rooms/${id}`);
          if (!room) return res.status(404).json({ message: "Room not found" });
          return res.status(200).json(room);
        }
    
        const rooms = await getData("/rooms");
        return res.status(200).json(rooms);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    case "POST":
      try {
        const newRoom = await createData("/rooms", req.body);
        return res.status(201).json(newRoom);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    case "PUT":
      try {
        if (!id) return res.status(400).json({ message: "Room ID is required" });
        const updatedRoom = await updateData(`/rooms/${id}`, req.body);
        return res.status(200).json(updatedRoom);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    case "DELETE":
      try {
        if (!id) return res.status(400).json({ message: "Room ID is required" });
        const deletedRoom = await deleteData(`/rooms/${id}`);
        return res.status(200).json({ message: "Room deleted successfully", deletedRoom });
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    default:
      res.setHeader("Allow", ["GET", "POST", "PUT", "DELETE"]);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}