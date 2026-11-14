import { describe, expect, it } from "vitest";
import { qualifyLead } from "./submitLead";
describe("qualifyLead", () => {
  it("qualifies a decision-maker with budget and near timeline", () => {
    expect(qualifyLead({ budget: "15-40k", timeline: "1-3m", decisionMaker: "yes" })).toBe("qualified");
  });
  it("does not qualify the lowest budget even with fast timeline", () => {
    expect(qualifyLead({ budget: "under-5k", timeline: "asap", decisionMaker: "yes" })).toBe("nurture");
  });
  it("does not qualify someone only exploring without decision power", () => {
    expect(qualifyLead({ budget: "5-15k", timeline: "exploring", decisionMaker: "no" })).toBe("nurture");
  });
});
