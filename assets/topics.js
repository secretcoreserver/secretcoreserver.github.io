// Homepage checklist. Mark a step true once it has been tested.
const goal = [
  ["Install Proxmox and set up remote administration", true],
  ["Connect guests through a private bridge", true],
  ["Mount the archive and share it with Windows", true],
  ["Test a backup and restore on a sample folder", false],
  ["Compare wired and wireless transfer speeds", false]
];

// Each project has one information panel. The key matches its ID in projects.js.
window.TOPICS = {
 homelab: {
  label:"Hardware",
  specs:{"CPU":"Ryzen 5 · 6C / 12T","Memory":"32 GB DDR4","Boot SSD":"500 GB","Archive":"2 TB USB","GPU":"GTX 1660 Super"},
  tools:["Proxmox VE","Linux","LXC","Caddy","NAT"],
  objective:"I’m turning a spare desktop into a home server for file storage, media streaming and smart home automation. I started by making the machine manageable without a monitor and getting its virtual guests online."
 },
 nas:{label:"Storage",specs:{"Archive":"2 TB USB","Filesystem":"exFAT","Protocol":"SMB","NAS guest":"Debian LXC","Memory":"1 GB","CPU":"1 vCPU"},tools:["Samba","Linux","UUID"]},
 core:{specs:{"Host":"Proxmox VE","Guest":"Ubuntu Server LTS","Console":"Serial"},tools:["Linux","Virtualization"]},
 laundry:{label:"Hardware",specs:{"Controller":"ESP32","Motion sensor":"MPU6500 series","Display":"OLED","Bus":"I²C"},tools:["Arduino","Fusion 360","Bambu Studio"]},
 portfolio:{specs:{"Hosting":"GitHub Pages","Content":"Markdown","Rendering":"Client-side"},tools:["HTML","CSS","JavaScript"]},
 polarcentre:{label:"Planned setup",specs:{"Guest":"Debian LXC","Access":"Local network","Runtime":"Python"},tools:["systemd","Proxmox VE"]},
 vpn:{label:"Planned setup",specs:{"Tunnel":"WireGuard","Access":"Selected services","Archive":"LAN only"}},
 backend:{label:"Planned setup",specs:{"API":"FastAPI","Database":"SQLite","Runtime":"Docker"}},
 mobile:{label:"Planned setup",specs:{"Framework":"React Native","Tooling":"Expo","Language":"TypeScript"}},
 pc:{label:"Planned controls",specs:{"System":"Windows","Power on":"Wake-on-LAN","Status":"Online / offline"}},
 archive:{label:"Planned storage",specs:{"Target":"2 × 20 TB","Access":"LAN only","Pool under review":"mergerfs"}},
 streamdeck:{label:"Planned hardware",specs:{"Display":"5–7 inch","Input":"Touch","Controller":"Undecided"}}
};
