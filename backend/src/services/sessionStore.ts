import session from "express-session";
import pg from "pg";

/**
 * Lightweight PostgreSQL-backed session store for express-session so sessions
 * persist across serverless invocations and container restarts without extra dependencies.
 */
export class PgSessionStore extends session.Store {
  private pool: pg.Pool;
  private tableReady: Promise<void>;

  constructor(connectionString: string) {
    super();
    this.pool = new pg.Pool({ connectionString });
    this.tableReady = this.pool
      .query(
        `CREATE TABLE IF NOT EXISTS user_sessions (
          sid TEXT PRIMARY KEY,
          sess JSONB NOT NULL,
          expire TIMESTAMPTZ NOT NULL
        );
        CREATE INDEX IF NOT EXISTS idx_user_sessions_expire ON user_sessions (expire);`,
      )
      .then(() => undefined)
      .catch((error) => {
        console.error("Failed to initialize user_sessions table", error);
      });
  }

  override get(
    sid: string,
    callback: (err?: unknown, session?: session.SessionData | null) => void,
  ): void {
    void this.tableReady
      .then(() =>
        this.pool.query<{ sess: session.SessionData }>(
          "SELECT sess FROM user_sessions WHERE sid = $1 AND expire > NOW()",
          [sid],
        ),
      )
      .then((result) => callback(null, result.rows[0]?.sess ?? null))
      .catch((error) => callback(error));
  }

  override set(
    sid: string,
    sess: session.SessionData,
    callback?: (err?: unknown) => void,
  ): void {
    const maxAge = sess.cookie?.maxAge ?? 8 * 60 * 60 * 1000;
    const expire = new Date(Date.now() + maxAge);
    void this.tableReady
      .then(() =>
        this.pool.query(
          `INSERT INTO user_sessions (sid, sess, expire)
           VALUES ($1, $2::jsonb, $3)
           ON CONFLICT (sid) DO UPDATE SET sess = EXCLUDED.sess, expire = EXCLUDED.expire`,
          [sid, JSON.stringify(sess), expire],
        ),
      )
      .then(() => callback?.())
      .catch((error) => callback?.(error));
  }

  override destroy(sid: string, callback?: (err?: unknown) => void): void {
    void this.tableReady
      .then(() => this.pool.query("DELETE FROM user_sessions WHERE sid = $1", [sid]))
      .then(() => callback?.())
      .catch((error) => callback?.(error));
  }

  override touch(
    sid: string,
    sess: session.SessionData,
    callback?: (err?: unknown) => void,
  ): void {
    const maxAge = sess.cookie?.maxAge ?? 8 * 60 * 60 * 1000;
    const expire = new Date(Date.now() + maxAge);
    void this.tableReady
      .then(() =>
        this.pool.query("UPDATE user_sessions SET expire = $2 WHERE sid = $1", [
          sid,
          expire,
        ]),
      )
      .then(() => callback?.())
      .catch((error) => callback?.(error));
  }
}
