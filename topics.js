// Each key matches a project ID in projects.js.
// A card title also acts as a journal category. Match its spelling in journal.md.
window.TOPICS = {
  homelab: {
    related: ["nas", "core"],
    specs: {"Processor":"6C / 12T", "Memory":"32 GB", "Archive drive":"2 TB"},
    tools: ["Proxmox VE", "Linux", "Samba", "Caddy", "Networking"],
    objective: "I’m turning a spare desktop into a home server for file storage, media streaming and smart home automation. My first goal was to reach the archive from a Windows PC without moving the drive.",
    cards: [
      {
        title: "Virtualization",
        summary: "Proxmox hosts a Debian container and an Ubuntu VM.",
        facts: {"Host":"Proxmox VE", "NAS":"LXC", "Services":"Ubuntu VM"},
        detail: "I put Samba in an unprivileged Debian container and gave application workloads a separate Ubuntu virtual machine. That lets me test services without installing them on the host.",
        next: "Measure memory and CPU use during file transfers before changing the container’s allocation."
      },
      {
        title: "Storage",
        summary: "Samba shares a 2 TB archive with my Windows PC.",
        facts: {"Capacity":"2 TB", "Filesystem":"exFAT", "Protocol":"SMB"},
        detail: "The USB drive stays connected to the Proxmox host. I mounted it by filesystem UUID so the host can identify the same drive after a reboot. Samba in the NAS container gives Windows authenticated access to the files.",
        next: "The mapped drive briefly appeared disconnected after reboot. I’ll check startup order and test a backup and restore on a sample folder before expanding the archive."
      },
      {
        title: "Security",
        summary: "The archive is intended for local access only.",
        facts: {"Scope":"Home LAN", "Access":"Sign-in", "VPN":"Planned"},
        detail: "Samba requires authentication. Caddy forwards local HTTPS requests to the management interface. The browser’s certificate warning showed that the client still needed a way to verify trust.",
        next: "Verify certificate trust locally. When I add WireGuard, test that remote clients can reach approved services while the archive stays private to the home network."
      },
      {
        title: "Networking",
        summary: "A virtual bridge connects guests through the host.",
        facts: {"Uplink":"Wi-Fi", "Bridge":"Internal", "Routing":"NAT"},
        detail: "The host routes traffic from the guests’ internal network through its wireless adapter. Address translation lets the router send replies back to the host.",
        next: "I checked that the routing service came back after reboot. Next I’ll compare local throughput on wired and wireless connections."
      }
    ]
  }
};
