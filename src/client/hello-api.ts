// Fixture: Consumer client — typed fetch wrapper for hello-api

const HELLO_API_BASE_URL =
  process.env.HELLO_API_URL ?? "http://localhost:3001";

export interface GreetingResponse {
  data: {
    id: string;
    message: string;
    locale: string;
    createdBy: string;
    createdAt: string;
    metadata: {
      tone: "formal" | "casual" | "friendly";
      category: string;
    };
    legacyCode: string;
  };
}

export interface GreetingsListResponse {
  data: GreetingResponse["data"][];
  total: number;
}

export async function fetchGreeting(id: string): Promise<GreetingResponse> {
  const res = await fetch(`${HELLO_API_BASE_URL}/greetings/${id}`);
  if (!res.ok) throw new Error(`Failed to fetch greeting ${id}`);
  return res.json() as Promise<GreetingResponse>;
}

export async function fetchGreetings(): Promise<GreetingsListResponse> {
  const res = await fetch(`${HELLO_API_BASE_URL}/greetings`);
  if (!res.ok) throw new Error("Failed to fetch greetings");
  return res.json() as Promise<GreetingsListResponse>;
}
