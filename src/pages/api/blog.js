import { getData, createData, updateData, deleteData } from "@/helpers/db.js";

export default async function handler(req, res) {
  const { method, query } = req;
  const { id } = query;

  switch (method) {
    case "GET":
      try {
        if (query.alias) {
          const room = await getData(`/blog/alias/${query.alias}`);
          if (!room) return res.status(404).json({ message: "Blog not found" });
          return res.status(200).json(room);
        }


        if (id) {
          // Fetch a single blog by ID
          const blog = await getData(`/blog/${id}`);
          if (!blog) return res.status(404).json({ message: "Blog not found" });
          return res.status(200).json(blog);
        }
        // Fetch all blogs
        const blogs = await getData("/blog");
        return res.status(200).json(blogs);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    case "POST":
      try {
        const newBlog = await createData("/blog", req.body);
        return res.status(201).json(newBlog);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    case "PUT":
      try {
        if (!id) return res.status(400).json({ message: "Blog ID is required" });
        const updatedBlog = await updateData(`/blog/${id}`, req.body);
        return res.status(200).json(updatedBlog);
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    case "DELETE":
      try {
        if (!id) return res.status(400).json({ message: "Blog ID is required" });
        const deletedBlog = await deleteData(`/blog/${id}`);
        return res.status(200).json({ message: "Blog deleted successfully", deletedBlog });
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    default:
      res.setHeader("Allow", ["GET", "POST", "PUT", "DELETE"]);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}