import { Collection, MongoClient, ServerApiVersion, Document } from "mongodb";

let client: MongoClient | null = null;

export default async function dbConnect<T extends Document = Document>(
  collectionName: string,
): Promise<Collection<T>> {
  if (!client) {
    client = new MongoClient(process.env.MONGODB_URI as string, {
      serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
      },
    });

    await client.connect();
    await client.db("admin").command({ ping: 1 });
    console.log("✅ MongoDB connected successfully");
  }

  return client.db("TypeScriptCrudOperation").collection<T>(collectionName);
}
