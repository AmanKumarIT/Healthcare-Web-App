#  Mini Healthcare Support App

A real-world healthcare intake prototype built for NGOs. Patients describe their symptoms through a clean form, and the app uses **OpenAI GPT** to generate an instant AI-powered health summary with urgency level and basic precautions. All submissions are stored in **MongoDB Atlas** and viewable in an admin dashboard.

---

##  Features

- **Patient Intake Form** — name, age, contact, symptoms, urgency level
- **AI Symptom Analysis** — GPT-powered summary, urgency suggestion, and precautions
- **MongoDB Storage** — every submission saved with AI response
- **Admin Dashboard** — view, search, and filter all submissions by urgency
- **Responsive UI** — Tailwind CSS, works on mobile and desktop
- **Vercel-ready** — environment variables configured for deployment

---

##  Project Structure

```
healthcare-app/
 app/
    api/
       submit/route.ts        # POST: validate, call AI, save to DB
       ai-summary/route.ts    # POST: call OpenAI, return parsed JSON
       submissions/route.ts   # GET: list last 50 submissions
    form/
       layout.tsx             # SEO metadata for form page
       page.tsx               # Patient intake form (client)
    dashboard/
       layout.tsx             # SEO metadata for dashboard
       page.tsx               # Admin dashboard (client)
    layout.tsx                 # Root layout (Navbar, Footer, SEO)
    page.tsx                   # Home / landing page
 components/
    Navbar.tsx                 # Responsive navigation bar
    AIResponseCard.tsx         # Styled AI result display card
    SubmissionCard.tsx         # Dashboard submission card
 lib/
    mongodb.ts                 # Mongoose connection helper (serverless-safe)
 models/
    Submission.ts              # Mongoose schema
 .env.local.example             #  copy this to .env.local
 next.config.ts
```

---

##  Environment Variables

Copy `.env.local.example` to `.env.local` and fill in your values:

```bash
cp .env.local.example .env.local
```

| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB Atlas connection string |
| `OPENAI_API_KEY` | OpenAI platform API key |
| `NEXT_PUBLIC_BASE_URL` | Base URL for internal API calls (local: `http://localhost:3000`) |

---

##  MongoDB Atlas Setup

1. Go to [https://cloud.mongodb.com](https://cloud.mongodb.com) and create a free account.
2. Click **"Build a Database"**  choose **Free (M0)** tier  pick a region.
3. Create a **database user** (username + password — save these).
4. Under **Network Access**, click **"Add IP Address"**  **"Allow Access from Anywhere"** (`0.0.0.0/0`).
5. Go to **Database**  **Connect**  **Drivers**  copy the connection string.
6. Replace `<password>` in the string with your database user password.
7. Paste it as `MONGODB_URI` in `.env.local`. The database name (`healthcare`) will be created automatically on first submission.

---

##  OpenAI API Key Setup

1. Go to [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys).
2. Sign in (or create an account).
3. Click **"Create new secret key"**  name it  copy the key immediately (shown only once).
4. Paste it as `OPENAI_API_KEY` in `.env.local`.
5. Make sure your account has billing set up (a small credit is enough for testing).

---

##  Local Development

**Prerequisites:** Node.js 18+ and npm

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.local.example .env.local
# Edit .env.local with your MongoDB URI and OpenAI API key

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

##  Vercel Deployment

1. Push your project to a **GitHub repository**.
2. Go to [https://vercel.com/new](https://vercel.com/new) and import your repo.
3. In the **Environment Variables** section, add:
   - `MONGODB_URI` — your Atlas connection string
   - `OPENAI_API_KEY` — your OpenAI key
   - `NEXT_PUBLIC_BASE_URL` — leave **blank** (Vercel sets `VERCEL_URL` automatically)
4. Click **Deploy**. Your app will be live at `https://your-project.vercel.app`.

> **Note:** Make sure MongoDB Atlas Network Access allows `0.0.0.0/0` so Vercel's dynamic IPs can connect.

---

##  Database Schema

Collection: `submissions`

| Field | Type | Description |
|---|---|---|
| `name` | String | Patient full name |
| `age` | Number | Patient age (1–120) |
| `contact` | String | Phone number or email |
| `symptoms` | String | Symptom description |
| `urgency` | String | `low` / `medium` / `high` / `emergency` |
| `ai_summary` | String | Raw AI response (JSON stringified) |
| `created_at` | Date | Submission timestamp |

---

##  Disclaimer

This application is a **prototype** intended for NGO screening use. It does **not** replace professional medical diagnosis or treatment. Always consult a licensed healthcare provider for medical decisions.

---

##  License

MIT — free to use and adapt for non-profit healthcare initiatives.
