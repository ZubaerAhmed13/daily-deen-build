import { answer, fromUs } from "../src/halal/lists.ts";

export const config = { runtime: "edge" };
export default (request: Request) =>
  answer(request, process.env.USDA_KEY, fromUs);
