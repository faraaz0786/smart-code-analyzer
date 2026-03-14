import { MongoClient, ServerApiVersion } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("Please define the MONGODB_URI environment variable in .env.local");
}

const options = {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
};

let client;
let clientPromise;

// Prevent multiple Mongo connections in Next.js
if (!global._mongoClient) {
  client = new MongoClient(uri, options);
  global._mongoClient = client;
}

client = global._mongoClient;

if (!global._mongoClientPromise) {
  global._mongoClientPromise = client.connect().then((client) => {
    console.log("✅ MongoDB connected successfully");
    return client;
  });
}

clientPromise = global._mongoClientPromise;

export default clientPromise;