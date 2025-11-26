// src/api/ticketsApi.ts
export type Ticket = {
  id: string;
  subject: string;
  status: "open" | "pending" | "closed";
  priority: "low" | "medium" | "high";
  customer: string;
  createdAt: string;
};

const mockTickets: Ticket[] = Array.from({ length: 40 }).map((_, i) => ({
  id: `TKT-${1000 + i}`,
  subject: `Issue with order #${i + 1}`,
  status: ["open", "pending", "closed"][i % 3] as Ticket["status"],
  priority: ["low", "medium", "high"][i % 3] as Ticket["priority"],
  customer: ["Aman", "Swadesh", "David", "John"][i % 4],
  createdAt: new Date(Date.now() - i * 86400000).toISOString(),
}));

const wait = (ms: number) => new Promise((res) => setTimeout(res, ms));

export const fetchTickets = async (): Promise<Ticket[]> => {
  await wait(200);
  return mockTickets;
};
