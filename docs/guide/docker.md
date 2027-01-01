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

Switch between Containers, Images, Volumes and Networks with the buttons at the top of the Docker tab. Pulling, creating and removing need edit access to the host.

A container's Details show its command, ports, volumes, networks, labels and variables. Variable values stay hidden until you ask. You can change the restart policy there too.

### New container {#new-container}

Pick New container and fill in the name and image. The image is pulled if the host doesn't have it. You can set ports, volumes and binds, variables (or paste a .env file), a network and the restart policy. Command, user, memory, CPUs, labels and privileged are under Advanced.

The form shows the `docker run` command it will use, and Copy as compose gives you the same thing as a compose file. Then pick Create and start, or Create. Termix warns you before making a container that is privileged, uses the host network, mounts the Docker socket or mounts `/`. Duplicate on a container opens the form already filled in.

### Updates and going back {#go-back}

After an update the old image is kept for 14 days, so you can pick Go back if the new version is broken. Pick It is fine to drop it sooner. Going back changes the image only. The new version may already have changed data in your volumes.

A container that didn't come from compose is updated by pulling the image and making the container again with the same settings. Termix asks first.

### Disk use {#disk-use}

Disk use shows what each cleanup would free: stopped containers, untagged images, unused images, unnamed volumes, named volumes and the build cache. Removing named volumes has its own confirm that lists them. Build cache is Docker only.

### Registry logins {#registries}

To pull private images from Docker Hub, GitHub, GitLab or your own registry, pick Log in to a registry. Type the username and password or token, or pick a saved password credential. The login is used for pulls, updates, new containers and stacks. Nothing stays on the host unless you pick Keep logged in on this host.

Checking for updates needs buildx with Docker, or `skopeo` on the host with Podman. Termix keeps an answer for 6 hours, and a registry on plain http can't be checked.

Termix warns you before it stops the container or stack it runs in, and it does not update or redeploy that one from inside.

### Files {#files}

The Files tab on a container browses its files, even when it is stopped or has no shell. Browse files does the same for volumes and images. You can view, edit small files, upload and download. Volumes are read only, and Termix asks before pulling a small helper image to read them.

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

### History {#stack-history}

History on the Compose and Environment tabs keeps the last 50 versions of each file, including edits made on the host itself. Compare a version with the current one and restore it. Restoring never deploys on its own. Only people who can edit the stack see variable history.

### Stacks from Git {#git-stacks}

A new stack can come from a Git repository. Give an https or SSH URL, a branch and the path of the compose file. For a private repository, pick a password credential that holds an access token, or an SSH key credential.

Check for changes shows the new commits and file changes before you pull them. If you changed a file on the host, the pull waits until you keep or throw away your change. Nothing deploys until you say so. Over https this works even when the host has no `git`.

Stack management needs a Linux or macOS host with Docker Compose v2, or a compose provider for Podman, and SFTP enabled for the SSH user.

![Docker](/img/guide/docker.png)
