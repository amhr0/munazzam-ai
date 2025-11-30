
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      const poolConnection = mysql.createPool(process.env.DATABASE_URL);
      _db = drizzle(poolConnection);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}
