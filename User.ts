export class User {
  private _userId: string;
  private _username: string;
  private _password: string;

  constructor(username: string, password: string) {
    this._userId = crypto.randomUUID();
    this._username = this.setUserName(username);
    this._password = this.setPassword(password);
  }
  getUserName() {
    return this._username;
  }

  getPassword() {
    return this._password;
  }
  getUserId() {
    return this._userId;
  }
  setUserName(username: string): string {
    if (username.length < 3)
      throw new Error("Username must be atleast 3 characters");
    return username;
  }

  setPassword(password: string) {
    if (password.length < 3)
      throw new Error("Password must be atleast 3 characters");

    const chars = ["!", "?", "&", "@", "#"];
    let count = 0;

    for (const char of chars) {
      if (password.includes(char)) {
        count++;
        if (count >= 2) break;
      }
    }

    if (count < 2)
      throw new Error("Password must contains atleast 2 special characters");

    return password;
  }
}
