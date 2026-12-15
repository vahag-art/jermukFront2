import { getData, createData, updateData, deleteData } from "@/helpers/db.js";

export default async function handler(req, res) {
  const { method, query } = req;
  const { id } = query;

  switch (method) {
    case "GET":
      try {
        if (query.alias) {
          const room = await getData(`/offers/alias/${query.alias}`);
          if (!room) return res.status(404).json({ message: "Offer not found" });
          return res.status(200).json(room);
        }


        if (id) {
          // Fetch a single offer by ID
          const offer = await getData(`/offers/${id}`);
          if (!offer) return res.status(404).json({ message: "Offer not found" });
          return res.status(200).json(offer);
        }
        // Fetch all offers
        const offers = await getData("/offers");
        return res.status(200).json(offers);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    case "POST":
      try {
        const newOffer = await createData("/offers", req.body);
        return res.status(201).json(newOffer);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    case "PUT":
      try {
        if (!id) return res.status(400).json({ message: "Offer ID is required" });
        const updatedOffer = await updateData(`/offers/${id}`, req.body);
        return res.status(200).json(updatedOffer);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    case "DELETE":
      try {
        if (!id) return res.status(400).json({ message: "Offer ID is required" });
        const deletedOffer = await deleteData(`/offers/${id}`);
        return res.status(200).json({ message: "Offer deleted successfully", deletedOffer });
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    default:
      res.setHeader("Allow", ["GET", "POST", "PUT", "DELETE"]);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}