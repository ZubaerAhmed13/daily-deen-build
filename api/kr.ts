import { answer, fromKorea } from "../src/halal/lists.ts";

// Asked from Seoul: the ministry is slow or closed to callers from abroad.
export const config = { runtime: "edge", regions: ["icn1"] };
export default (request: Request) =>
  answer(request, process.env.KOREA_KEY, fromKorea);
