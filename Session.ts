export class Session {
  private _sessionId: string;
  private _userId: string;
  private _expiryDate: Date;

  constructor(userId: string, expiryDate: Date) {
    this._sessionId = crypto.randomUUID();
    this._userId = userId;
    this._expiryDate = expiryDate;
  }

  getSessionId() {
    return this._sessionId;
  }

  getUserId() {
    return this._userId;
  }
}
