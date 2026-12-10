import { text } from "../pages/text.js";
const txt = new text();
await txt.browseropen();
await txt.clickenablebtn();
await txt.typetextbox();