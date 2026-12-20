---
title: Docker
---

# Docker

Open Docker on a host to see its containers. Container and stack details open inside Docker. Image pulls appear in Jobs. Use split screen to keep logs beside your terminal.

## Set up a host

1. Make sure the SSH user can run Docker. Check by running `docker ps` in a terminal on the host. If it asks for a password or says permission denied, either add the user to the `docker` group and sign in again, or use one of the sudo choices in step 5:

   ```bash
   sudo usermod -aG docker $USER
   ```

2. Edit the host and turn on Enable Docker in the Docker section.
3. If the host uses Podman, set Container Runtime to Podman.
4. If `docker` is not on the SSH user's PATH, set CLI path to the full path of the program. On QNAP with Container Station that is `/share/CACHEDEV1_DATA/.qpkg/container-station/bin/docker`. It has to be an absolute path with no shell characters. Leave it empty to use `docker` or `podman`.
5. Set Run Docker:
   - Directly: the SSH user runs Docker itself (the default).
   - With sudo and the saved Sudo Password: every command runs through sudo with the Sudo Password saved for the host. The password goes to sudo on stdin and never shows up on a command line.
   - With passwordless sudo: for users allowed to run sudo without a password.
6. Save. Open the host's menu and pick Docker.

With sudo, container shells need the `script` program on the host (part of util-linux on Linux). Stack files are still read and written as the SSH user.

## What you can do

- Containers: See every container with its image, state, ports and uptime. Start, stop, restart, pause, unpause or remove them.
- Stats: Live CPU, memory, network and disk use per container.
- Logs: Read a container's logs, follow them live, and download them.
- Console: Open a shell inside a running container.
- Updates: See which containers have a newer image and update them.
- Images: See every image with its tag, size and whether a container uses it. Pull new images, look at their details, and remove them.
- Volumes: See every volume and whether a container uses it. Create, inspect and remove them.
- Networks: See every network. Create bridge, overlay, macvlan or ipvlan networks with an optional subnet, inspect and remove them.
- Remove unused: Clean up images, volumes or networks that no container uses in one go. It says how much space it freed.
- Stacks: Manage compose projects when stack management is on.

Switch between Containers, Images, Volumes and Networks with the buttons at the top of the Docker tab. Pulling, creating and removing need edit access to the host, and show up in Operations Center run history.

## Stacks

Stack management is for compose projects. It is off by default and invisible until you turn it on.

1. An admin opens Settings, Connections and turns on Stack management.
2. On a host, turn on Stack management in the Docker section. The Stacks folder defaults to /opt/stacks.
3. Open the Docker tab. A Containers | Stacks switcher shows at the top.

Each stack is a folder in the Stacks folder with a compose file and an optional .env file. Compose projects that run elsewhere on the host also show up, without file editing.

- New stack: Pick a name and paste a compose file, then create.
- Compose: Edit the file, check it, then save or save and deploy. Ctrl+S saves.
- Environment: Edit variables in a table with hidden values, or as raw text.
- Actions: Deploy, pull and deploy, restart, pause, stop, take down or destroy. Most also work on one service.
- Logs and terminal: Read the logs of the whole stack or one service, and open a shell in a running service.

Stack management needs a Linux or macOS host with the compose plugin installed, and SFTP enabled for the SSH user.

![Docker](/img/guide/docker.png)
