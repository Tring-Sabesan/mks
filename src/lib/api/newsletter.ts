const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

export async function fetchNewsletterList(): Promise<unknown[]> {
  const res = await fetch(`${BASE_URL}/newsletter`);
  if (!res.ok) throw new Error("Failed to fetch newsletter");
  return res.json();
}

export async function fetchNewsletterById(id: string): Promise<unknown> {
  const res = await fetch(`${BASE_URL}/newsletter/${id}`);
  if (!res.ok) throw new Error(`Failed to fetch newsletter ${id}`);
  return res.json();
}

export async function createNewsletter(data: unknown): Promise<unknown> {
  const res = await fetch(`${BASE_URL}/newsletter`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create newsletter");
  return res.json();
}
