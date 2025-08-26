import { json } from "stream/consumers";
import { Session } from "./Session";
import { IStorable } from "./interfaces";
import fs from "fs/promises";

export class FileStore implements IStorable {

  getFilePath(sessionId: string) {
    return `./sessions/${sessionId}.json`;
  }

    async add(session: Session): Promise<string> {
    const sessionFile = this.getFilePath(session.getSessionId());
    await fs.writeFile(sessionFile, JSON.stringify(session));
    return "Session saved successfully";
  }

  async delete(sessionId: string): Promise<void> {
    const filePath = this.getFilePath(sessionId);
    try {
      await fs.unlink(filePath);
    } catch (err) {
      throw new Error("Failed to delete");
    }
  }
  
  async retrieve(sessionId: string): Promise<Session | undefined> {
    const filePath = this.getFilePath(sessionId);
    const data = await fs.readFile(filePath, "utf-8");
    const session: Session = JSON.parse(data);
    return session;
  }
}
