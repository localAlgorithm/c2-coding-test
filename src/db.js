import pg from "pg";
export const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
export async function migrate() {
  await pool.query(`create table if not exists notes (id serial primary key, body text not null, created_at timestamptz not null default now())`);
}
export async function addNote(body) {
  const { rows } = await pool.query("insert into notes (body) values ($1) returning id", [body]);
  return rows[0].id;
}
