const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

export async function fetchClientList(): Promise<unknown[]> {
  const res = await fetch(`${BASE_URL}/client`);
  if (!res.ok) throw new Error("Failed to fetch client");
  return res.json();
}

export async function fetchClientById(id: string): Promise<unknown> {
  const res = await fetch(`${BASE_URL}/client/${id}`);
  if (!res.ok) throw new Error(`Failed to fetch client ${id}`);
  return res.json();
}

export async function createClient(data: unknown): Promise<unknown> {
  const res = await fetch(`${BASE_URL}/client`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create client");
  return res.json();
}
