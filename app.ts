import express from "express";
import cookieParser from "cookie-parser";
import { SessionStore } from "./SessionStore";
import { UserService } from "./service";
import { error } from "console";
import { Session } from "./Session";
import { FileStore } from "./fileStore";
import { User } from "./User";
import MemoryStore from "./MemoryStore";

const app = express();

app.set("view engine", "ejs");
app.use(cookieParser());
app.use(express.urlencoded({ extended: false }));

const store = getSessionStoreType();

app.get("/", (req, res) => {
  res.render("login");
});

app.get("/login", (req, res) => {
  res.render("login");
});

app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const service = new UserService();
  const user = service.findUser(username, password);
  if (!user)
    res.render("login", { error: "Invalid credentials, please try again." });
  else {
    //todo: remove one newdate
    const expiryDate = new Date(new Date().getTime() + 2 * 60 * 60 * 1000);
    const session = new Session(user.getUserId(), expiryDate);
    store.addSession(session);

    res.cookie("sid", session.getSessionId(), { expires: expiryDate });

    res.redirect("dashboard");
  }
});

app.get("/dashboard", async (req, res) => {
  const sessionId = req.cookies["sid"];
  if (!sessionId) res.render("login");
  else {
    const user: User | undefined = await store.deserializeUser(sessionId);
    if (user) res.render("dashboard", { username: user.getUserName() });
  }
});

function getSessionStoreType() {
  return new SessionStore(new MemoryStore());
  //return new SessionStore(new FileStore());
}

app.listen(8085, () => {
  console.log("Server is now running");
});
