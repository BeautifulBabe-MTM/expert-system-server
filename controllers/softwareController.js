import Software from "../models/Software.js";

export const getRecommendations = async (req, res) => {
  try {
    const { os, purpose, level, free } = req.body;

    const query = {
      os: { $in: [os] },
      purpose: { $in: [purpose] },
      suitableFor: { $in: [level] },
      ...(free !== "any" && { free: free === "true" })
    };

    const results = await Software.find(query);
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: "Error fetching recommendations", error });
  }
};

export const addSoftware = async (req, res) => {
  try {
    const newSoftware = new Software(req.body);
    await newSoftware.save();
    res.json({ message: "Software added", data: newSoftware });
  } catch (error) {
    res.status(500).json({ message: "Error adding software", error });
  }
};
