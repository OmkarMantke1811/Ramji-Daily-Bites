import { MailtrapClient } from "mailtrap";
import dotenv from "dotenv"

dotenv.config()


const TOKEN = process.env.MailTrapToken;

export const mailTrapClient = new MailtrapClient({
  token: TOKEN,
});

export const sender = {
  email: "hello@demomailtrap.com",
  name: "Omkar",
};
