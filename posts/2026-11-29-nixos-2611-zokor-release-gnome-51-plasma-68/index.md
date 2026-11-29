---
title: "NixOS 26.11 'Zokor' lands with GNOME 51, Plasma 6.8 and post-quantum SSH keys"
summary: "NixOS 26.11 'Zokor', released 28 November 2026, ships GNOME 51, KDE Plasma 6.8 and Linux 6.18 LTS, adds post-quantum SSH host keys by default, and stays supported until 30 June 2027."
date: 2026-11-29T15:15:00Z
section: tech
tags: [linux, nixos, gnome, kde]
layout: feature
accent: blue
kicker: "New release"
cover: false
pointsTitle: "In short"
points:
  - "NixOS 26.11 'Zokor' arrived on 28 November 2026 with GNOME 51 and KDE Plasma 6.8."
  - "OpenSSH now creates hybrid ML-DSA-44/Ed25519 host keys by default, adding post-quantum protection."
  - "The default kernel is Linux 6.18 LTS, with Linux 7.3 available for newer hardware."
  - "Upgrade before the end of the year: NixOS 26.05 loses support on 31 December 2026."
affects:
  - { name: NixOS, logo: nixos }
image:
  file: "nixos-2611-desktop.jpg"
  alt: "NixOS 26.11 running KDE Plasma 6.8.3 on Wayland"
  caption: "Image: Linuxiac"
sources:
  - url: https://linuxiac.com/nixos-26-11-released-with-gnome-51-kde-plasma-6-8/
    title: "NixOS 26.11 Released with GNOME 51, KDE Plasma 6.8"
    publisher: "Linuxiac"
  - url: https://tecadmin.net/nixos-26-11-zokor-released/
    title: "NixOS 26.11 'Zokor' Released: GNOME 51, Plasma 6.8, Linux 7.3"
    publisher: "TecAdmin"
  - url: https://nixos.org/manual/nixos/stable/release-notes
    title: "NixOS 26.11 release notes"
    publisher: "NixOS"
---

NixOS 26.11, codenamed "Zokor", arrived on 28 November 2026 as the project's twice-yearly stable release. It brings two new desktops, a long-term kernel, a newer toolchain, and a quiet but notable security change: every fresh install now generates SSH host keys that resist future quantum attacks.

![NixOS 26.11 running KDE Plasma 6.8.3 on Wayland](nixos-2611-desktop.jpg "Image: Linuxiac")

```stats
wide: true
caption: "NixOS 26.11 at a glance"
items:
  - value: "GNOME 51"
    label: "Default desktop option"
    note: "Plasma 6.8 beside it"
    tone: blue
  - value: "6.18 LTS"
    label: "Default kernel"
    note: "Linux 7.3 available"
    tone: green
  - value: "80+"
    label: "New modules"
    note: "Brave, Falco, Forgejo runners"
    tone: blue
  - value: "30 Jun 2027"
    label: "Supported until"
    note: "About seven months"
    tone: yellow
```

## Two new desktops

GNOME moves to version 51 and KDE Plasma to 6.8 (6.8.3 at release), each with its own graphical installation image. COSMIC reaches 1.11 and now turns on the power and scheduler services System76 recommends. Cinnamon, Xfce, MATE, LXQt, Budgie and COSMIC remain available through the same declarative configuration, so switching desktops still means editing one file and rebuilding.

## Kernel and toolchain

The default kernel stays on the long-term Linux 6.18 branch, the safe choice for servers and machines that value stability over the newest drivers. Linux 7.3 ships in the package set for anyone who wants it:

```text
boot.kernelPackages = pkgs.linuxPackages_7_3;
```

Underneath, the release moves to GCC 16, LLVM 22, Node.js 24 as the default, systemd 262 and Mesa 26.3. PostgreSQL 18 becomes the default database for fresh installs, and new Nextcloud deployments default to version 34. Existing systems keep the versions tied to their original install, so an upgrade does not silently move a database to a new major version. Python 2 is gone from the top-level package set entirely: any configuration still pointing at it will fail to evaluate.

## Post-quantum SSH keys by default

The security change most readers will never notice is in OpenSSH. New host keys are now hybrid ML-DSA-44/Ed25519, pairing a post-quantum algorithm with the familiar Ed25519 curve. The idea is simple: a key generated today should still hold up if large quantum computers arrive during the lifetime of the machine. PHP-FPM services also get tighter hardening in this release.

## Nix 2.35 can run without its daemon

Nix itself reaches 2.35, and the release adds the option to run Nix without its background daemon, doing store operations directly instead. That usually needs root privileges, so most desktop users will keep the daemon. A smaller quality-of-life change lets users set a retention period after which old Nix build logs are removed automatically.

Systemd-boot gains automatic boot assessment: if a new generation keeps failing to boot, the loader marks it bad and falls back to the previous one without anyone picking from the menu. Boot entries on the system partition are now named after their content hash instead of a generation number, and existing entries are migrated on the next rebuild.

## More than 80 new modules

The release adds over 80 configuration modules. Some that home server owners and administrators will notice first:

- A dedicated module for the Brave browser, replacing the old habit of configuring it through Chromium.
- Forgejo Actions runners and Garm, a runner manager for GitHub and Gitea Actions.
- Portmaster, an application-level firewall, and Falco for runtime security monitoring.
- OpenBao Agent for secrets management and Zerobyte for automated backups.
- A new XDG module for managing base directory variables from the NixOS configuration.
- Kvrocks and Memgraph databases, OpenSearch dashboards, and better container image handling in K3s and RKE2.

## Before you upgrade

```callout
tone: yellow
title: "Read the migration notes first"
body: |
  Podman moves to 6.x and GitLab to 19 in this release, and both carry breaking changes. Check the "Backward Incompatibilities" section of the [release notes](https://nixos.org/manual/nixos/stable/release-notes) before rebuilding a server, and leave `system.stateVersion` exactly as it is — it records the release the system was first installed on, not the one it runs now.
```

Three more defaults change under existing configurations. The firewall's reverse-path filtering now defaults to loose mode instead of strict; anyone relying on strict filtering must turn it back on explicitly. Support for the x86_64-darwin platform is dropped. And the channel tarball `nixexprs.tar.xz` will be retired after 31 December 2027, so flake users pulling Nixpkgs from channels should switch to the `.tar.zst` file now.

```tabs
items:
  - label: "Systems using channels"
    body: |
      Run `sudo nix-channel --add https://channels.nixos.org/nixos-26.11 nixos`, then `sudo nixos-rebuild switch --upgrade`.
  - label: "Systems using flakes"
    body: |
      Point the Nixpkgs input at `github:NixOS/nixpkgs/nixos-26.11`, then run `nix flake update nixpkgs` followed by `sudo nixos-rebuild switch --flake .#`.
```

If anything breaks, reboot and pick the previous generation from the boot menu, or run `sudo nixos-rebuild switch --rollback`. That rollback is the point of the whole design: a bad upgrade costs a reboot, not a reinstall.

## The support window

```timeline
title: "What stays supported, and for how long"
items:
  - date: "28 Nov 2026"
    title: "NixOS 26.11 'Zokor' released"
    tone: green
    body: "GNOME 51, Plasma 6.8, Linux 6.18 LTS, Nix 2.35."
  - date: "31 Dec 2026"
    title: "NixOS 26.05 'Yarara' reaches end of life"
    tone: yellow
    body: "About a month to move any remaining 26.05 systems."
  - date: "30 Jun 2027"
    title: "NixOS 26.11 support ends"
    tone: blue
    body: "Each release gets about seven months, until a month after the next one ships."
```

NixOS ships two releases a year, in May and November, and there is no long-term support release. Graphical and minimal install images for x86_64 and aarch64 are on the [NixOS download page](https://nixos.org/download/).

```faq
items:
  - summary: "Should system.stateVersion change when upgrading?"
    body: "No. Keep the value from the first install. It controls defaults for stateful services such as PostgreSQL, and changing it can trigger data migrations that were never planned."
  - summary: "Does the new kernel matter for a server?"
    body: "Probably not. The default stays on Linux 6.18 LTS, which is the point: servers get security fixes on a stable branch, while Linux 7.3 is there for desktops with hardware that needs newer drivers."
  - summary: "Do existing SSH host keys change?"
    body: "No. The hybrid ML-DSA-44/Ed25519 keys apply to keys generated on fresh installs. Existing keys keep working as before."
```
