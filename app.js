import { PERKS } from './data/perks.js';
import { initTabs, initBuildSubTabs, initState, initRaces, writeBuildId, initSpecial } from './core.js';
initTabs();
initBuildSubTabs();
initState();
initRaces();
initSpecial();
writeBuildId('phase6.2.7');


document.addEventListener('click', (e) => {
  const btn = e.target.closest('.subtab');
  if(!btn) return;
  if(btn.dataset.subtab === 'special') {
    setTimeout(() => initSpecial(), 0);
  }
});

function renderArmorInventory(){

  const wrap = document.getElementById("inventoryArmor");
  if(!wrap) return;

  wrap.innerHTML = "<h3>ARMOR</h3>";

  const slots = [
    ["head","Head"],
    ["body","Body"],
    ["l_arm","Left Arm"],
    ["l_leg","Left Leg"],
    ["r_arm","Right Arm"],
    ["r_leg","Right Leg"]
  ];

  slots.forEach(([id,label])=>{

    const row = document.createElement("div");
    row.className = "armor-row";

    const title = document.createElement("div");
    title.textContent = label.toUpperCase();

    row.appendChild(title);

    ARMOR.filter(a=>a.slot===id).forEach(item=>{

      const btn = document.createElement("button");
      btn.textContent = item.name + " (DT " + item.dt + ")";

      if(state.armorEquipped[id] === item.id){
        btn.classList.add("active");
      }

      btn.onclick = ()=>{

        state.armorEquipped[id] = item.id;

        renderInventory();
  renderArmorInventory();
        renderSheet();
      };

      row.appendChild(btn);
    });

    wrap.appendChild(row);
  });
}
