import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { slots } from "./image-slots.mjs";

const map = {
 "about/banner":"1767034242054-5f0bd9259377","doctors/banner":"1631217868264-e5b90bb7e133","locations/banner":"1766326018033-f3bba48a0cb2",
 "treatments/banner":"1766297246931-7b861269dab0","services/banner":"1762625570087-6d98fca29531","resources/banner":"1548014251-6c4f4b6055d3",
 "blog/banner":"1758024836397-2c9c698087f0","contact/banner":"1795062705583-700d09825a20",
 "treatments/ivf":"1543829969-57899edf981b","treatments/iui":"1758691461935-202e2ef6b69f","treatments/icsi":"1707944746033-0232ca340fc6",
 "treatments/egg-freezing":"1629711052614-b322b496aee7","treatments/embryo-freezing":"1546608135-e5de34abc308",
 "services/assessment":"1770134846141-a7a11976145d","services/testing":"1639772823849-6efbd173043c","services/consultation":"1758691461990-03b49d969495","services/donor-programs":"1582486225644-aeacf6aa0b1b",
 "doctors/doctor-1":"1758691462651-611d730c5272","doctors/doctor-2":"1645066928295-2506defde470","doctors/doctor-3":"1618053448748-b7251851d014","doctors/doctor-4":"1594824476967-48c8b964273f",
 "locations/location-1":"1777788795060-cc5dae2ab1b0","locations/location-2":"1666728092874-c16015ce8328","locations/location-3":"1791398423445-a8f744958cc7",
 "resources/process":"1784362320693-76b69ed2ffed","resources/success":"1535571393765-ea44927160be","resources/faq":"1765896387398-1e1ae8d2eb85",
 "testimonials/t1":"1543342384-1f1350e27861","testimonials/t2":"1545386673-7723f55e5490","testimonials/t3":"1605812830455-2fadc55bc4ba","testimonials/t4":"1585352489367-8ad9a2b1adad","testimonials/t5":"1542644416-2289c587843e","testimonials/t6":"1551934262-db2d7dd517f4",
 "blog/what-to-expect-first-ivf-cycle":"1758691463198-dc663b8a64e4","blog/egg-freezing-when-to-start":"1585352489367-8ad9a2b1adad","blog/nutrition-for-fertility":"1712873069353-87c44687d345",
 "blog/understanding-male-fertility":"1528218635780-5952720c9729","blog/emotional-wellbeing-during-treatment":"1506126613408-eca07ce68773","blog/frozen-embryo-transfer-explained":"1546608135-a7cdb3901a34",
 "contact/contact":"1583846712268-a77d97b7fd68","home/process-bg":"1524230572899-a752b3835840","home/cta-bg":"1621448273078-36b4eac3e01f",
};
const raw = "stock-raw/";
fs.mkdirSync(raw,{recursive:true});
const bySlot = Object.fromEntries(slots.map(s=>[s.file.replace(/\.webp$/,""),s]));
let ok=0, fail=[];
for (const [slot,id] of Object.entries(map)) {
  const s = bySlot[slot]; if(!s){fail.push(slot+" (no slot)");continue;}
  const f = raw+slot.replace("/","__")+".jpg";
  try{
    if(!fs.existsSync(f)){
      const r = await fetch(`https://images.unsplash.com/photo-${id}?w=${Math.max(s.w,1200)*(s.w>1500?1:1.4)|0}&q=82&fm=jpg&fit=max`);
      if(!r.ok) throw new Error(r.status);
      fs.writeFileSync(f, Buffer.from(await r.arrayBuffer()));
    }
    await sharp(f).resize(s.w,s.h,{fit:"cover",position:"attention"}).webp({quality:84}).toFile("public/images/"+s.file);
    ok++;
  }catch(e){fail.push(slot+" "+e.message)}
}
console.log("ok",ok,"fail",fail);
