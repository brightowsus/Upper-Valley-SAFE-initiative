const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const Stripe = require("stripe");

dotenv.config();

const app = express();

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("STRIPE_SECRET_KEY is missing from environment variables.");
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Remove any trailing slash from CLIENT_URL
const clientUrl = (process.env.CLIENT_URL || "").replace(/\/+$/, "");

const allowedOrigins = [
  clientUrl,
  "https://www.uppervalleysafeinitiative.com",
  "https://www.uppervalleysafeinitiative.org",
  "https://uppervalleysafeinitiative.com",
  "https://uppervalleysafeinitiative.org",
  "http://localhost:5173",
];

// Vercel preview addresses for this team
const previewPattern =
  /^https:\/\/upper-valley-safe-[a-z0-9-]+-upper-valley-safe-initiative\.vercel\.app$/;

const isAllowed = (origin) =>
  Boolean(origin) &&
  (allowedOrigins.includes(origin) || previewPattern.test(origin));

app.use(
  cors({
    origin: (origin, callback) => callback(null, isAllowed(origin)),
  })
);

app.use(express.json());

// Check that the backend is running
app.get("/", (req, res) => {
  res.json({
    message: "Upper Valley SAFE Initiative API is running",
  });
});

// Create Stripe Checkout Session
app.post("/api/donations/checkout", async (req, res) => {
  try {
    const { amount, frequency } = req.body;
    const donationAmount = Number(amount);

    if (
      !Number.isFinite(donationAmount) ||
      donationAmount < 0.5 ||
      donationAmount > 100000
    ) {
      return res.status(400).json({
        error: "Please enter a valid donation amount.",
      });
    }

    if (!["Monthly", "One time"].includes(frequency)) {
      return res.status(400).json({
        error: "Invalid donation frequency.",
      });
    }

    const amountInCents = Math.round(donationAmount * 100);
    const isMonthly = frequency === "Monthly";

    // Send the donor back to the site they came from
    const origin = req.get("origin");
    const returnUrl = isAllowed(origin) ? origin : clientUrl;

    const session = await stripe.checkout.sessions.create({
      mode: isMonthly ? "subscription" : "payment",
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "Donation to Upper Valley SAFE Initiative",
              description: isMonthly
                ? "Monthly donation supporting child safety education and prevention."
                : "One-time donation supporting child safety education and prevention.",
            },
            unit_amount: amountInCents,
            ...(isMonthly && { recurring: { interval: "month" } }),
          },
          quantity: 1,
        },
      ],
      success_url: `${returnUrl}/donate/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${returnUrl}/donate/cancel`,
    });

    res.json({ url: session.url });
  } catch (error) {
    console.error("Stripe Checkout Error:", error.message);

    res.status(500).json({
      error: "Unable to create donation checkout. Please try again.",
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});