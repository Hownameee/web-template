import { Collection, Db, InsertOneResult, MongoClient } from "mongodb";
import { v7 } from "uuid";
import { User } from "./type";

export class Models {
	public db: Db;
	private client: MongoClient;

	constructor(db: Db, client: MongoClient) {
		this.db = db;
		this.client = client;
	}

	async close() {
		await this.client.close();
	}

	async insertUser(username: string, password: string): Promise<InsertOneResult> {
		const id = v7();
		const collection = this.db.collection("user");
		const res = await collection.insertOne({ uuid: id, username: username, password: password });
		return res;
	}

	async selectPasswordByUsername(username: string) {
		const collection: Collection<User> = this.db.collection("user");
		const res = await collection.findOne({ username: username });
		if (res) {
			return res.password;
		}
		return null;
	}
}

export default async function openDB(mongoUri: string): Promise<Models> {
	const client = new MongoClient(mongoUri);
	await client.connect();

	const database: Db = client.db("todos");
	const collection = database.collection("user");
	await collection.createIndex({ username: 1 }, { unique: true });

	return new Models(database, client);
}
