import express from 'express';
import Software from '../models/Software.js';

const router = express.Router();

const mockData = [
  { name: 'Visual Studio Code', category: 'IDE', os: 'Windows/Mac/Linux', complexity: 'Low', purpose: 'Development' },
  { name: 'JetBrains IntelliJ IDEA', category: 'IDE', os: 'Windows/Mac/Linux', complexity: 'Medium', purpose: 'Development' },
  { name: 'Adobe Photoshop', category: 'Graphics', os: 'Windows/Mac', complexity: 'High', purpose: 'Design' },
  { name: 'LibreOffice', category: 'Office Suite', os: 'Windows/Mac/Linux', complexity: 'Low', purpose: 'Office' },
];

router.post('/', async (req, res) => {
  const { os, purpose, complexity } = req.body;

  try {
    const results = await Software.find({ os, purpose, complexity });

    if (results.length > 0) {
      return res.json(results);
    }

    const filtered = mockData.filter(item => {
      return (
        (!os || item.os.toLowerCase().includes(os.toLowerCase())) &&
        (!purpose || item.purpose.toLowerCase().includes(purpose.toLowerCase())) &&
        (!complexity || item.complexity.toLowerCase() === complexity.toLowerCase())
      );
    });

    res.json(filtered.length > 0 ? filtered : mockData);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
