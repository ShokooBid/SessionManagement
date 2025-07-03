import { database } from "./database";
import { User } from "./User";

export class UserService {
  findUser(username: string, password: string): User | undefined {
    return database.find(
      (user) =>
        username === user.getUserName() && password === user.getPassword()
    );
  }
}
