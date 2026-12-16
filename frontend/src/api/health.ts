/** Health response returned by the backend. */
export type HealthResponse = {
  status: string;
  database: string;
};

/** Fetch the backend health status for the application shell. */
export async function fetchHealth(): Promise<HealthResponse> {
  const response = await fetch("/api/v1/health");
  if (!response.ok) {
    throw new Error("Health check failed");
  }
  return response.json() as Promise<HealthResponse>;
}
