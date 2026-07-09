import { drizzle } from "drizzle-orm/expo-sqlite";
import { useMigrations } from "drizzle-orm/expo-sqlite/migrator";
import * as SQLite from "expo-sqlite";
import migrations from "../../../drizzle/migrations";

const expo = SQLite.openDatabaseSync("recurrly.db", {
  enableChangeListener: true,
});

const db = drizzle(expo);

const sqlMigrations = () => {
  const { success, error } = useMigrations(db, migrations);
  console.log(success);
  console.log(error);
  return { success, error };
};

export { db, sqlMigrations };
