import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
async function main() {
  if (await prisma.shipment.count() > 0) { console.log("Seed skipped: data exists."); return; }
  const drivers = await Promise.all([
    prisma.driver.create({data:{name:"Aarav Mehta",phone:"+91 90000 11001"}}),
    prisma.driver.create({data:{name:"Ishita Rao",phone:"+91 90000 11002"}}),
    prisma.driver.create({data:{name:"Kabir Singh",phone:"+91 90000 11003"}})
  ]);
  const vehicles = await Promise.all([
    prisma.vehicle.create({data:{registration:"BR01AB1024",type:"Mini truck",capacityKg:1200}}),
    prisma.vehicle.create({data:{registration:"OD02CD2048",type:"Van",capacityKg:800}}),
    prisma.vehicle.create({data:{registration:"WB03EF4096",type:"Heavy truck",capacityKg:5000}})
  ]);
  const records = [
    ["RS-2401","Northstar Retail","Patna, Bihar","Gaya, Bihar",350,"IN_TRANSIT",0],
    ["RS-2402","Aster Foods","Kolkata, West Bengal","Bhubaneswar, Odisha",680,"ASSIGNED",1],
    ["RS-2403","Urban Supply Co.","Ranchi, Jharkhand","Patna, Bihar",420,"PICKED_UP",2],
    ["RS-2404","Meridian Medical","Bhubaneswar, Odisha","Cuttack, Odisha",90,"DELIVERED",0],
    ["RS-2405","BluePeak Stores","Siliguri, West Bengal","Patna, Bihar",760,"CREATED",null],
    ["RS-2406","Evergreen Goods","Dhanbad, Jharkhand","Ranchi, Jharkhand",210,"DELAYED",1]
  ] as const;
  for (const [trackingCode,customerName,origin,destination,weightKg,status,idx] of records) {
    await prisma.shipment.create({data:{trackingCode,customerName,origin,destination,weightKg,status:status as never,priority:trackingCode==="RS-2403"?"High":"Normal",...(idx!==null?{driverId:drivers[idx].id,vehicleId:vehicles[idx].id}:{})}});
  }
  await prisma.maintenance.create({data:{vehicleId:vehicles[1].id,description:"Routine brake inspection",dueAt:new Date(Date.now()+3*86400000)}});
}
main().finally(()=>prisma.$disconnect());
