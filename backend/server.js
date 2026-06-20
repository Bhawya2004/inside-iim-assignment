import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// Stub endpoint for testing
app.post('/api/research', async (req, res) => {
  const { companyName } = req.body;

  if (!companyName || typeof companyName !== 'string' || companyName.trim() === '') {
    return res.status(400).json({ error: 'companyName is required and must be a non-empty string' });
  }

  const trimmedCompanyName = companyName.trim();
  console.log(`Received research request for: ${trimmedCompanyName} (Stub Mode)`);

  // Simulate a short network delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // Mock response mapping
  res.json({
    companyName: trimmedCompanyName,
    researchData: `Mock research data gathered for ${trimmedCompanyName}. Relevant news highlights positive sentiment around their recent product announcements, offset by rising competitive pressures.`,
    analysis: {
      strengths: [
        'Robust global brand equity and customer loyalty',
        'Strong research and development capabilities in core sectors'
      ],
      risks: [
        'Intense competition from emerging low-cost competitors',
        'Macroeconomic headwinds impacting consumer discretionary spending'
      ],
      signals: [
        'Strategic pivot towards subscription-based software models',
        'Favorable regulatory subsidies in key international markets'
      ]
    },
    decision: 'Invest',
    confidence: 'Medium',
    reasoning: [
      `${trimmedCompanyName} maintains a dominant market share despite intensifying competitive dynamics.`,
      `Transition to higher-margin subscription services acts as a solid buffer for margins.`,
      `We recommend a 'Medium' confidence Invest decision based on current industry tailwinds.`
    ]
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
