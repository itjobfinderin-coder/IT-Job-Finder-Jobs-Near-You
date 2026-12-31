import { api } from "./api";

// Returns the authenticated candidate's dashboard data (user, stats, profile strength).
export async function getCandidateDashboard() {
  const { data } = await api.get("/candidate/dashboard");
  return data;
}
