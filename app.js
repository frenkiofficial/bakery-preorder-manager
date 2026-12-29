// Built by @frenkiofficial — https://github.com/frenkiofficial
const B_orders=JSON.parse(JSON.stringify(BAKERY_DATA.orders));
let B_filter="All",B_selected=B_orders[0].id,B_seq=311;
const B_$=id=>document.getElementById(id);
const B_money=n=>"$"+n.toFixed(2);
const B_price=o=>BAKERY_DATA.menu.find(m=>m.name===o.item).price*o.qty;
const B_next={New:"Baking",Baking:"Ready",Ready:"Picked up"};
function B_render(){
 const revenue=B_orders.reduce((s,o)=>s+B_price(o),0);
 const unpaid=B_orders.reduce((s,o)=>s+Math.max(0,B_price(o)-o.paid),0);
 const ready=B_orders.filter(o=>o.status==="Ready").length;
 const toBake=B_orders.filter(o=>o.status==="New"||o.status==="Baking").reduce((s,o)=>s+o.qty,0);
 B_$("statOrders").textContent=B_orders.length;
 B_$("statRevenue").textContent=B_money(revenue);
 B_$("statUnpaid").textContent=B_money(unpaid);
 B_$("statReady").textContent=ready;
 B_$("statBake").textContent=toBake+" items";
 const q=B_$("search").value.toLowerCase();
 const rows=B_orders.filter(o=>(B_filter==="All"||o.status===B_filter||(B_filter==="Unpaid"&&o.paid<B_price(o)))&&JSON.stringify(o).toLowerCase().includes(q));
 B_$("listMeta").textContent=rows.length+" of "+B_orders.length+" preorders shown, sorted by pickup time.";
 B_$("list").innerHTML=rows.slice().sort((a,b)=>a.pickup.localeCompare(b.pickup)).map(o=>
  `<div class="row ${o.id===B_selected?"sel":""}" data-id="${o.id}"><div><strong>${o.id} · ${o.customer}</strong><div class="meta">${o.qty} × ${o.item} · pickup ${o.pickup}</div></div><div style="text-align:right"><span class="badge">${o.status}</span><div class="meta">${B_money(B_price(o))} · ${o.paid>=B_price(o)?"paid in full":o.paid>0?"deposit "+B_money(o.paid):"unpaid"}</div></div></div>`).join("")||'<p class="meta">No orders match.</p>';
 document.querySelectorAll(".row").forEach(r=>r.onclick=()=>{B_selected=r.dataset.id;B_render();});
 const o=B_orders.find(x=>x.id===B_selected)||B_orders[0];
 B_$("detailTitle").textContent=o.id+" — "+o.customer;
 B_$("detail").innerHTML=`
  <div class="kv"><span>Item</span><strong>${o.qty} × ${o.item}</strong></div>
  <div class="kv"><span>Pickup</span><strong>${o.pickup} today</strong></div>
  <div class="kv"><span>Status</span><strong>${o.status}</strong></div>
  <div class="kv"><span>Order total</span><strong>${B_money(B_price(o))}</strong></div>
  <div class="kv"><span>Paid so far</span><strong>${B_money(o.paid)}</strong></div>
  <div class="kv"><span>Balance at pickup</span><strong>${B_money(Math.max(0,B_price(o)-o.paid))}</strong></div>
  ${o.note?`<p class="meta">Note: ${o.note}</p>`:""}
  <div class="detail-actions">
   ${B_next[o.status]?`<button class="primary" id="advanceBtn">Move to ${B_next[o.status]}</button>`:""}
   ${o.paid<B_price(o)?`<button id="payBtn">Mark balance paid</button>`:""}
  </div>`;
 const adv=B_$("advanceBtn"); if(adv) adv.onclick=()=>{o.status=B_next[o.status];B_$("note").textContent=o.id+" moved to "+o.status+".";B_render();};
 const pay=B_$("payBtn"); if(pay) pay.onclick=()=>{o.paid=B_price(o);B_$("note").textContent=o.id+" paid in full ("+B_money(o.paid)+").";B_render();};
}
["All","New","Baking","Ready","Picked up","Unpaid"].forEach(f=>{
 const b=document.createElement("button");b.textContent=f;if(f==="All")b.className="active";
 b.onclick=()=>{B_filter=f;document.querySelectorAll("#filters button").forEach(x=>x.classList.toggle("active",x===b));B_render();};
 B_$("filters").appendChild(b);
});
B_$("search").oninput=B_render;
B_$("addBtn").onclick=()=>{
 const s=BAKERY_DATA.sample;
 const o={id:"B-"+(B_seq++),customer:s.customer,item:s.item,qty:s.qty,pickup:s.pickup,status:"New",paid:0,note:"Phone preorder"};
 B_orders.push(o);B_selected=o.id;B_$("note").textContent="Added preorder "+o.id+" for "+s.customer+".";B_render();
};
B_$("resetBtn").onclick=()=>location.reload();
B_render();
