export const enquiryLabels: Record<string, string> = {
  submitted: "Submitted", under_review: "Under review", accepted: "Accepted",
  confirmed: "Confirmed", completed: "Completed", cancelled: "Cancelled",
};

export const enquiryTransitions: Record<string, string[]> = {
  submitted: ["under_review", "cancelled"], under_review: ["accepted", "cancelled"],
  accepted: ["confirmed", "cancelled"], confirmed: ["completed", "cancelled"],
};
