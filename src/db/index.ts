import { getCloudflareContext } from "@opennextjs/cloudflare";
import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Client } from "pg";
import * as schema from "./schema";

type HyperdriveEnv = { HYPERDRIVE?: { connectionString: string } };

export async function withDb<T>(
  operation: (db: NodePgDatabase<typeof schema>) => PromiseLike<T>
): Promise<T> {
  let connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    const { env } = getCloudflareContext();
    connectionString = (env as unknown as HyperdriveEnv).HYPERDRIVE?.connectionString;
  }
  if (!connectionString) {
    throw new Error("Set DATABASE_URL or configure the HYPERDRIVE binding");
  }

  // Workers need a fresh client for each request. Hyperdrive pools origin connections.
  const client = new Client({ connectionString });
  await client.connect();
  try {
    return await operation(drizzle(client, { schema }));
  } finally {
    await client.end();
  }
}
