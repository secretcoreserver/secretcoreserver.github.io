# Build journal

## 2026-12-19 | portfolio | In progress | Giving each build a history | Design, Documentation

A project card tells me where a build stands today. I also want to remember what went wrong on the way there. I picked Midnight Iris for this portfolio and organized my notes so a single entry can update both the journal and the project page.

Next: Publish the portfolio on GitHub Pages and test the first edit from GitHub.

## 2026-12-19 | polarcentre | Planned | Choosing a private dashboard | Monitoring, Networking

I reviewed Polarcentre’s deployment notes. Its Python server can run as a systemd service, so I can try it before setting up Docker. I want the public site to explain the build while the live metrics stay on my home network.

Next: Create a dedicated Debian container and check its network access before installing Polarcentre.

## 2026-12-18 | laundry | In progress | From a vibration trace to an enclosure | Sensing, Enclosure

I connected a motion sensor to an ESP32 over I²C and watched the readings change as I rotated and shook the board. A simple threshold has a problem. A single bump can look like the start of a wash cycle.

I also tested the OLED and worked on a snap-fit case in Fusion 360. I checked the USB opening and reviewed the sliced model before printing.

Next: Record a full cycle and compare sustained vibration with isolated bumps.

## 2026-12-18 | core | Milestone complete | The VM was running. Why was the terminal blank? | Virtualization, Console

I could log in through the graphical console, but the serial window just waited. I checked the virtual serial port in Proxmox and the login service inside Ubuntu. Sending test text through the port confirmed the connection, and I got the serial console working.

The useful distinction was between the virtual hardware and the process that presents the login prompt. I can test them separately.

Next: Install Docker and check that a small test service restarts after a reboot.

## 2026-12-17 | nas | In progress | Turning a USB drive into a network share | Storage, Security, Networking, Virtualization

I wanted to open files from Windows without moving the cable between computers. I checked the existing exFAT disk, mounted it by filesystem UUID and used Samba in an unprivileged Debian container to provide authenticated access.

After a reboot the mapped drive initially looked disconnected, then came back. That gave me a reason to check startup order before changing any credentials.

Next: Test backup and restore on a sample folder before expanding the archive.

## 2026-12-17 | homelab | Milestone complete | Managing the server without a monitor | Virtualization, Security

After sorting out memory seating and display output, I installed Proxmox on a repurposed desktop. I could manage it from another computer and configured Caddy to forward HTTPS requests to the management interface.

A shorter address and a trusted certificate are separate problems. The browser still warned me about certificate trust.

Next: Verify local certificate trust and compare wired and wireless throughput.

## 2026-12-17 | homelab | In progress | Routing virtual guests through Wi-Fi | Networking, Virtualization

I gave the virtual guests their own internal bridge. The host routes their outbound traffic through Wi-Fi and translates the source address so the router can send replies back. I saved the rules in a startup service and checked that the service came back after a reboot.

The key distinction was between the router’s gateway address and the server address I enter in my browser.
