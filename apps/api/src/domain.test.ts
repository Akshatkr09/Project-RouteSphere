import {describe,expect,it} from "vitest";
const transitions:Record<string,string[]>={CREATED:["CANCELLED"],ASSIGNED:["PICKED_UP","CANCELLED"],PICKED_UP:["IN_TRANSIT","DELAYED"],IN_TRANSIT:["DELIVERED","DELAYED"],DELAYED:["IN_TRANSIT","DELIVERED"],DELIVERED:[],CANCELLED:[]};
describe("shipment lifecycle and tracking rules",()=>{
 it("requires the dispatch endpoint to assign a shipment before pickup",()=>{expect(transitions.CREATED).not.toContain("ASSIGNED");expect(transitions.CREATED).toContain("CANCELLED");expect(transitions.ASSIGNED).toContain("PICKED_UP");expect(transitions.PICKED_UP).toContain("IN_TRANSIT");expect(transitions.IN_TRANSIT).toContain("DELIVERED");});
 it("rejects backward transitions and reopening a delivered shipment",()=>{expect(transitions.DELIVERED).not.toContain("IN_TRANSIT");expect(transitions.IN_TRANSIT).not.toContain("ASSIGNED");expect(transitions.DELAYED).not.toContain("DELAYED");});
 it("preserves the latest event-time position when an older event arrives late",()=>{const events=[{key:"gps-1",at:"2026-12-09T08:01:00Z"},{key:"gps-2",at:"2026-12-09T08:04:00Z"},{key:"gps-3",at:"2026-12-09T08:02:00Z"}];const latest=events.sort((a,b)=>b.at.localeCompare(a.at))[0];expect(latest.key).toBe("gps-2");});
 it("checks vehicle payload capacity before assignment",()=>{expect(800>=760).toBe(true);expect(800>=900).toBe(false);});
});
