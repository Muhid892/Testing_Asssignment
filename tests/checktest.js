import { checkbox } from "../pages/checkbox.js";

const ck = new checkbox();
await ck.browseropen();
await ck.clickcheckbox();
await ck.clickrmvbtn();
