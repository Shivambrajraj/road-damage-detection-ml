import axios from "axios";

// This will eventually be your FastAPI URL (e.g., http://localhost:8000)
const BASE_URL = "https://mock-api.roadguard.com"; 

// --- Our Trusty Dummy Data ---
const dummyDatabase = [
  { id: "REP-001", type: "Pothole", severity: "High", lat: 25.1990, lng: 85.5170, date: "2026-06-15", desc: "Massive crater in the middle lane." },
  { id: "REP-002", type: "Road Crack", severity: "Medium", lat: 25.2015, lng: 85.5150, date: "2026-06-14", desc: "Long spiderweb crack forming." },
  { id: "REP-003", type: "Pothole", severity: "Low", lat: 25.1950, lng: 85.5200, date: "2026-06-13", desc: "Small dip near the sidewalk." },
];

export const api = {
  // Fetch all reports for the dashboard
  getReports: async () => {
    // Faking a network request that takes 1 second
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ data: dummyDatabase });
      }, 1000);
    });
  },

  // Fetch a single report by its ID for the Details page
  getReportById: async (id) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const report = dummyDatabase.find((r) => r.id === id);
        if (report) resolve({ data: report });
        else reject(new Error("Report not found"));
      }, 800);
    });
  },

  // Submit a new report (mock)
  submitReport: async (reportData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log("Mock Axios POST to YOLOv8 Backend:", reportData);
        resolve({ status: 201, message: "Detection complete" });
      }, 1500);
    });
  }
};