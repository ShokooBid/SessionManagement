import { Session } from "./Session";
import { IStorable } from "./interfaces";

export default class MemoryStore implements IStorable {
  private _sessions: Session[] = [];

  add(session: Session): Promise<string> {
    this._sessions.push(session);
    return Promise.resolve("Session added successfully");
  }

  async delete(sessionId: string): Promise<void> {
    this._sessions = await this._sessions.filter(
      (s) => s.getSessionId() !== sessionId
    );
  }
  retrieve(sessionId: string): Promise<Session | undefined> {
    const session = this._sessions.find((s) => s.getSessionId() === sessionId);
    console.log(session);
    console.log(this._sessions);
    console.log(sessionId);
    return Promise.resolve(session);
  }
}
