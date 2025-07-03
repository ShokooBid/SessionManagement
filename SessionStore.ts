import { database } from "./database";
import { IStorable } from "./interfaces";
import { Session } from "./Session";
import { User } from "./User";

export class SessionStore {
  private _store: IStorable;
  constructor(store: IStorable) {
    this._store = store;
  }

  // Adds session to session store and returns sid
  async addSession(session: Session) {
    this._store.add(session);
  }

  async deleteSession(sessionId: string) {
    this._store.delete(sessionId);
  }

  async getSession(sessionId: string): Promise<Session | undefined> {
    return this._store.retrieve(sessionId);
  }

  async deserializeUser(sessionId: string): Promise<User | undefined> {
    const session = await this.getSession(sessionId);
    if (session) {
      const userId = session["_userId"];
      return database.find((user) => user.getUserId() === userId);
    } else throw new Error("The Session is Invalid");
  }
}
