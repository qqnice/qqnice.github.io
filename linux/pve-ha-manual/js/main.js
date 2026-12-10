{
/* ---------- Proxmox UI mock renderer ---------- */
const N = s => s.replace(/\{(\d)\}/g,'<b class="n">$1</b>');
const VMS = [['900','tpl-ubuntu','tpl'],['909','base-ubuntu','off'],['101','web1','run'],['102','web2','run']];
const icon = {dc:'▦',node:'▣',run:'▶',off:'▭',tpl:'▤',net:'⇄',st:'▥'};
function tree(o){
  const vms = o.vms || VMS;
  const it = [['dc',0,'Datacenter','dc'],['node',1,'PVE-1','node']]
    .concat(vms.map(v=>[v[0],2,v[0]+' ('+v[1]+')',v[2]]))
    .concat([['net',2,'localnetwork (PVE-1)','net'],['local',2,'local (PVE-1)','st']]);
  return '<div class="th">Server View ▾</div>' + it.map(([k,l,t,ic])=>{
    const sel = o.sel===k ? ' sel':'' , hl = o.thl&&o.thl[k] ? ' hl':'';
    const n = o.thl&&o.thl[k] ? '<b class="n">'+o.thl[k]+'</b>':'';
    return '<div class="ti'+sel+hl+'" style="padding-left:'+(8+l*16)+'px"><span class="ic '+(ic==='run'?'run':'')+'">'+icon[ic]+'</span>'+t+n+'</div>';
  }).join('');
}
function menu(o){
  if(!o.menu) return '';
  return '<div class="pv-menu'+(o.mhl?' ':'')+'">'+o.menu.map(m=>{
    const sub = m.startsWith('-'), t = sub?m.slice(1):m;
    const sel = o.msel===t?' sel':'', h = o.mhl&&o.mhl[t];
    return '<div class="mi'+(sub?' sub':'')+sel+(h?' hl':'')+'">'+t+(h?'<b class="n">'+h+'</b>':'')+'</div>';
  }).join('')+'</div>';
}
function pve(o){
  return '<div class="pve">'
   +'<div class="pv-top'+(o.tophl?' hl':'')+'" style="position:relative"><span class="logo">PRO<em>X</em>MOX</span><span class="ver">Virtual Environment 8.4.21</span><span class="srch">Search</span><span class="sp"></span><span class="btn">Documentation</span><span class="btn b">Create VM</span><span class="btn">Create CT</span><span>root@pam ▾</span>'+(o.tophl?'<b class="n">'+o.tophl+'</b>':'')+'</div>'
   +'<div class="pv-body"><div class="pv-tree'+(o.treehl?' hl':'')+'" style="position:relative">'+tree(o)+(o.treehl?'<b class="n" style="right:6px;top:4px">'+o.treehl+'</b>':'')+'</div>'
   +menu(o)
   +'<div class="pv-main"><div class="pv-bar"><span class="tt">'+o.title+'</span>'+N(o.tools||'')+'</div><div class="pv-c">'+N(o.body||'')+'</div></div></div>'
   +(o.tasks?'<div style="border-top:1px solid #cfcfcf;background:#fff;padding:5px 10px;position:relative" class="'+(o.taskhl?'hl':'')+'"><b>Tasks</b> &nbsp; Cluster log &nbsp;&nbsp;<span style="color:#555">Dec 09 14:02:11 &nbsp; PVE-1 &nbsp; root@pam &nbsp; VM 101 - Start &nbsp; OK</span>'+(o.taskhl?'<b class="n">'+o.taskhl+'</b>':'')+'</div>':'')
   +N(o.over||'')
   +'</div>';
}
const nodeMenu = ['Search','Summary','Notes','Shell','System','-Network','-Certificates','-DNS','-Hosts','-Time','-System Log','Updates','Firewall','Disks','Task History','Subscription'];
const vmMenu = ['Summary','Console','Hardware','Cloud-Init','Options','Task History','Monitor','Backup','Replication','Snapshots','Firewall','Permissions'];
const nodeTools = '<span class="btn">Reboot</span><span class="btn">Shutdown</span><span class="btn">&gt;_ Shell ▾</span><span class="btn">Bulk Actions ▾</span><span class="btn">Help</span>';
const vmTools = (h)=>'<span class="btn">▶ Start</span><span class="btn'+(h?' hl':'')+'" style="position:relative">⏻ Shutdown ▾'+(h?'{'+h+'}':'')+'</span><span class="btn">&gt;_ Console ▾</span><span class="btn">More ▾</span><span class="btn">Help</span>';
const M = {};
M['m-ui'] = pve({sel:'101',title:'Virtual Machine 101 (web1) on node \'PVE-1\'',tools:vmTools(),menu:vmMenu,msel:'Summary',tophl:1,treehl:2,mhl:{'Summary':3},tasks:1,taskhl:5,
  body:'<div style="position:relative" class="hl">{4}<table><tr><th colspan="2">web1 (Uptime: 00:12:40)</th></tr><tr><td>Status</td><td>running</td></tr><tr><td>CPU usage</td><td>0.8% of 2 CPU(s)</td></tr><tr><td>Memory usage</td><td>14.2% (290 MiB of 2.00 GiB)</td></tr><tr><td>Bootdisk size</td><td>16.00 GiB</td></tr><tr><td>IPs</td><td>192.168.100.10</td></tr></table></div>'});
M['m-net'] = pve({sel:'node',thl:{node:1},title:'Node \'PVE-1\'',tools:nodeTools,menu:nodeMenu,msel:'Network',mhl:{'Network':2},
  body:'<div style="margin-bottom:6px"><span class="btn">Create ▾</span> <span class="btn">Revert</span> <span class="btn">Edit</span> <span class="btn">Remove</span> <span class="btn">Apply Configuration</span></div><table><tr><th>Name</th><th>Type</th><th>Active</th><th>Autostart</th><th>Ports/Slaves</th><th>CIDR</th><th>Gateway</th></tr><tr><td>enp0s31f6</td><td>Network Device</td><td>Yes</td><td>No</td><td></td><td></td><td></td></tr><tr class="hl"><td style="position:relative">vmbr0{3}</td><td>Linux Bridge</td><td>Yes</td><td>Yes</td><td>enp0s31f6</td><td>10.24.4.114/24</td><td>10.24.4.254</td></tr><tr class="hl"><td style="position:relative">vmbr1{4}</td><td>Linux Bridge</td><td>Yes</td><td>Yes</td><td></td><td>192.168.100.1/24</td><td></td></tr></table>'});
M['m-shell'] = pve({sel:'node',thl:{node:1},title:'Node \'PVE-1\'',tools:nodeTools,menu:nodeMenu,msel:'Shell',mhl:{'Shell':2},
  body:'<div class="term">Linux PVE-1 6.8.12-43-pve #1 SMP PREEMPT_DYNAMIC x86_64\n\nroot@PVE-1:~# ip -br a show vmbr1\nvmbr1     UP     192.168.100.1/24 fe80::/64\nroot@PVE-1:~# cat /proc/sys/net/ipv4/ip_forward\n1\nroot@PVE-1:~# iptables -t nat -S POSTROUTING\n-P POSTROUTING ACCEPT\n-A POSTROUTING -s 192.168.100.0/24 -o vmbr0 -j MASQUERADE\nroot@PVE-1:~# █</div>'});
M['m-iso'] = pve({sel:'local',thl:{local:1},title:'Storage \'local\' on node \'PVE-1\'',menu:['Summary','Backups','ISO Images','CT Templates','Permissions'],msel:'ISO Images',mhl:{'ISO Images':2},
  body:'<div style="margin-bottom:6px"><span class="btn">Upload</span> <span class="btn hl" style="position:relative">Download from URL{3}</span> <span class="btn">Remove</span></div><table><tr><th>Name</th><th>Date</th><th>Format</th><th>Size</th></tr><tr><td>ubuntu-24.04.3-live-server-amd64.iso</td><td>2026-12-03 10:18</td><td>iso</td><td>3.27 GB</td></tr></table>'});
M['m-create'] = pve({sel:'node',title:'Node \'PVE-1\'',tools:nodeTools,menu:nodeMenu,msel:'Summary',body:'<div style="height:330px"></div>',
  over:'<div class="dlg"><div class="dh"><span>Create: Virtual Machine</span><span>✕</span></div><div class="tabs"><span>General</span><span>OS</span><span>System</span><span>Disks</span><span>CPU</span><span>Memory</span><span class="sel hl">Network{1}</span><span>Confirm</span></div><div class="fm"><label>No network device</label><div>☐</div><label>Bridge:</label><div class="fld dd hl">vmbr1{2}</div><label>VLAN Tag:</label><div class="fld">no VLAN</div><label>Model:</label><div class="fld dd hl">VirtIO (paravirtualized){3}</div><label>MAC address:</label><div class="fld">auto</div><label>Firewall:</label><div>☑</div></div><div class="ft"><span class="btn">Back</span><span class="btn b">Next</span></div></div>'});
M['m-cd'] = pve({sel:'900',vms:[['900','tpl-ubuntu','run']],title:'Virtual Machine 900 (tpl-ubuntu) on node \'PVE-1\'',tools:vmTools(),menu:vmMenu,msel:'Hardware',mhl:{'Hardware':1},
  body:'<div style="margin-bottom:6px"><span class="btn">Add ▾</span> <span class="btn">Remove</span> <span class="btn hl" style="position:relative">Edit{3}</span> <span class="btn">Disk Action ▾</span> <span class="btn">Revert</span></div><table><tr><td>Memory</td><td>2.00 GiB</td></tr><tr><td>Processors</td><td>2 (1 sockets, 2 cores)</td></tr><tr><td>BIOS</td><td>Default (SeaBIOS)</td></tr><tr class="sel hl"><td style="position:relative">CD/DVD Drive (ide2){2}</td><td>local:iso/ubuntu-…-live-server-amd64.iso,media=cdrom</td></tr><tr><td>Hard Disk (scsi0)</td><td>local:900/vm-900-disk-0.qcow2,discard=on,size=16G</td></tr><tr><td>Network Device (net0)</td><td>virtio=BC:24:11:5A:0E:19,bridge=vmbr1,firewall=1</td></tr></table>',
  over:'<div class="dlg" style="top:150px;width:400px;left:auto;right:16px;transform:none"><div class="dh"><span>Edit: CD/DVD Drive</span><span>✕</span></div><div class="fm"><label>Bus/Device:</label><div class="fld">IDE 2</div><label>◯ Use CD/DVD disc image file</label><div></div><label>◯ Use physical drive</label><div></div><label class="hl" style="position:relative">◉ Do not use any media{4}</label><div></div></div><div class="ft"><span class="btn b">OK</span><span class="btn">Reset</span></div></div>'});
M['m-ctx'] = pve({sel:'900',vms:[['900','tpl-ubuntu','off']],thl:{'900':1},title:'Virtual Machine 900 (tpl-ubuntu) on node \'PVE-1\'',tools:vmTools(),menu:vmMenu,msel:'Summary',body:'<div style="height:220px;color:#777">status: stopped</div>',
  over:'<div class="ctx" style="left:140px;top:110px"><div>Start</div><div>Pause</div><div>Shutdown</div><div>Stop</div><div>Reboot</div><hr><div>Migrate</div><div class="hl">Clone{2}</div><div class="hl">Convert to template{3}</div><hr><div>Console</div></div>'});
M['m-clone'] = pve({sel:'900',vms:[['900','tpl-ubuntu','tpl'],['909','base-ubuntu','off']],title:'Template 900 (tpl-ubuntu) on node \'PVE-1\'',tools:'<span class="btn">Clone</span><span class="btn">More ▾</span><span class="btn">Help</span>',menu:['Summary','Hardware','Cloud-Init','Options','Task History','Backup','Replication','Firewall','Permissions'],msel:'Summary',body:'<div style="height:300px"></div>',
  over:'<div class="dlg"><div class="dh"><span>Clone VM Template 900</span><span>✕</span></div><div class="fm"><label>Target node:</label><div class="fld dd">PVE-1</div><label>VM ID:</label><div class="fld hl">101{1}</div><label>Name:</label><div class="fld hl">web1{2}</div><label>Resource Pool:</label><div class="fld dd"></div><label>Mode:</label><div class="fld dd hl">Full Clone{3}</div><label>Target Storage:</label><div class="fld dd hl">local{4}</div><label>Format:</label><div class="fld dd">QEMU image format</div></div><div class="ft"><span class="btn b">Clone</span></div></div>'});
M['m-stop'] = pve({sel:'101',thl:{'101':1},title:'Virtual Machine 101 (web1) on node \'PVE-1\'',tools:vmTools(2),menu:vmMenu,msel:'Summary',body:'<div style="height:200px"></div>',
  over:'<div class="ctx" style="right:150px;top:72px"><div>Reboot</div><div>Shutdown</div><div class="hl">Stop{3}</div><div>Hibernate</div></div>'});
for(const id in M){const el=document.getElementById(id); if(el) el.innerHTML=M[id];}

/* ---------- route diagram ---------- */
const svg = document.getElementById('dia'), cap = document.getElementById('cap');
const S = {
  p1:{txt:'階段一：學生連 10.24.4.114:80，PVE-1 用 DNAT 把連線改送到 web1（192.168.100.10）。只有一台在服務。',dst:'目的地 192.168.100.10:80',show:['fA'],dim:['w2','vip','kv','kvt'],x1:0,w2:'.11 · 尚未建立'},
  p1f:{txt:'階段一 web1 當機：DNAT 仍然把連線送往 .10，但那裡沒有人回應，網站停擺。這就是單點故障。',dst:'目的地 192.168.100.10:80',show:[],dim:['w2','vip','kv','kvt'],x1:1,w2:'.11 · 尚未建立'},
  p2:{txt:'階段二：DNAT 改送到浮動 IP 192.168.100.100。web1 優先權 150，平常由它持有 VIP；web2 以 100 待命，靠 VRRP 心跳監看。',dst:'目的地 192.168.100.100:80',show:['fB','fC'],dim:[],x1:0,w2:'.11 · BACKUP'},
  p2f:{txt:'階段二 web1 當機：約 3 秒沒收到心跳，web2 把 VIP 拿過去並廣播新的 MAC。學生的網址不用改，網頁變成 web2。',dst:'目的地 192.168.100.100:80',show:['fB','fD'],dim:['kv','kvt'],x1:1,w2:'.11 · MASTER，持有 VIP'}
};
const flows = ['fA','fB','fC','fD'];
function setS(k){
  const s = S[k];
  flows.forEach(f=>document.getElementById(f).classList.toggle('hide',!s.show.includes(f)));
  ['w2','vip','kv','kvt'].forEach(id=>document.getElementById(id).classList.toggle('off',s.dim.includes(id)));
  document.getElementById('x1').classList.toggle('hide',!s.x1);
  document.getElementById('w1').classList.toggle('off',!!s.x1);
  document.getElementById('x1').classList.remove('off');
  document.getElementById('dst').textContent = s.dst;
  document.getElementById('w2t').textContent = s.w2;
  document.getElementById('w1t').textContent = k==='p2'?'.10 · MASTER，持有 VIP':'.10 · nginx';
  cap.textContent = s.txt;
  document.querySelectorAll('.seg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===k));
}
document.querySelectorAll('.seg button').forEach(b=>b.addEventListener('click',()=>setS(b.dataset.s)));
setS('p1');

/* ---------- copy buttons ---------- */
document.querySelectorAll('.cb').forEach(cb=>{
  const b = document.createElement('button'); b.type='button'; b.className='cp'; b.textContent='複製';
  b.addEventListener('click',async()=>{
    const t = cb.querySelector('pre').innerText;
    try{ await navigator.clipboard.writeText(t); b.textContent='已複製'; }
    catch(e){ const r=document.createRange(); r.selectNodeContents(cb.querySelector('pre')); const sel=getSelection(); sel.removeAllRanges(); sel.addRange(r); b.textContent='已選取，按 Ctrl+C'; }
    setTimeout(()=>b.textContent='複製',1800);
  });
  cb.appendChild(b);
});

/* ---------- progress checkboxes ---------- */
let saved = {};
try{ saved = JSON.parse(localStorage.getItem('pve-ha-done')||'{}'); }catch(e){}
document.querySelectorAll('.done input').forEach(c=>{
  c.checked = !!saved[c.dataset.k];
  c.addEventListener('change',()=>{ saved[c.dataset.k]=c.checked; try{ localStorage.setItem('pve-ha-done',JSON.stringify(saved)); }catch(e){} });
});
}
