import express from "express";
import prisma from "../connection/prisma.js";
import { requireAuth, requireRole } from "../middleware/requireAuth.js";

const router = express.Router();

router.use(requireAuth, requireRole("CANDIDATE"));

// Target profile checklist. Only fullName is stored in the schema today; the other
// items are reported as unsupported (done: false) so the strength score is not inflated.
const PROFILE_CHECKLIST = [
  { key: "fullName", label: "Full name", supported: true },
  { key: "headline", label: "Professional headline", supported: false },
  { key: "skills", label: "Skills", supported: false },
  { key: "resume", label: "Resume", supported: false },
];

// GET /api/candidate/dashboard
// Returns the authenticated candidate's own data only (identified from the JWT).
// Stats are null when the backing data model does not exist yet.
router.get("/dashboard", async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.auth.id },
      select: {
        id: true,
        email: true,
        role: true,
        candidateProfile: { select: { fullName: true } },
      },
    });

    if (!user?.candidateProfile) {
      return res.status(404).json({ message: "Candidate profile not found" });
    }

    const fullName = user.candidateProfile.fullName;
    const items = PROFILE_CHECKLIST.map(({ key, label, supported }) => ({
      key,
      label,
      supported,
      done: key === "fullName" ? Boolean(fullName?.trim()) : false,
    }));
    const completed = items.filter((item) => item.done).length;

    return res.json({
      user: { id: user.id, email: user.email, role: user.role, fullName },
      stats: {
        appliedJobs: null,
        savedJobs: null,
        unreadNotifications: null,
      },
      profile: {
        completed,
        total: items.length,
        percent: Math.round((completed / items.length) * 100),
        items,
      },
    });
  } catch (err) {
    console.error("Candidate dashboard error:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

export default router;
