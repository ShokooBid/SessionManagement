import { Session } from "./Session";

export interface IStorable {
  add(session: Session): Promise<string>;
  delete(sessionId: string): Promise<void>;
  retrieve(sessionId: string): Promise<Session | undefined>;
}

