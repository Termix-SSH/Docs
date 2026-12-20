---
title: "Object Storage"
sidebar_label: "Overview"
sidebar_position: 0
slug: "/object-storage"
description: "Browse and manage S3-compatible object storage buckets and files."
hide_title: true
custom_edit_url: null
plugin_id: "object-storage"
plugin_version: "1.2.0"
plugin_latest: true
---
Object Storage lets you browse and manage the buckets you keep at S3-compatible services from one place in Termix. Add a login for each service, then work with files, change bucket settings and watch how much each bucket holds.

Open Buckets from the Pages menu or the command palette.

## Supported services

Any service that speaks the S3 API works. These have a preset that fills in the endpoint for you:

| Service                | Endpoint                                        | Notes                                    |
| ---------------------- | ----------------------------------------------- | ---------------------------------------- |
| Amazon S3              | `https://s3.<region>.amazonaws.com`             | Use the region of the bucket             |
| MinIO                  | Your own address                                | Turn on path style addresses             |
| Cloudflare R2          | `https://<account id>.r2.cloudflarestorage.com` | Region is `auto`. Create an R2 API token |
| Backblaze B2           | `https://s3.<region>.backblazeb2.com`           | Use an application key                   |
| Wasabi                 | `https://s3.<region>.wasabisys.com`             |                                          |
| DigitalOcean Spaces    | `https://<region>.digitaloceanspaces.com`       | Region is for example `nyc3`             |
| Hetzner Object Storage | `https://<region>.your-objectstorage.com`       | Region is for example `fsn1`             |
| Other S3-compatible    | Your own address                                | SeaweedFS, Ceph, Garage and similar      |

Keys are stored encrypted on the Termix server and are never shown again. When you edit a login, leave a key empty to keep the saved one.

A service on a private address, like a MinIO box in your home network, works. Termix only allows the endpoint you entered. If the service uses a certificate from a private authority, paste the CA certificate in the login.

## Logins

Open the Logins section and add a login with the endpoint, the region and an access key. Use Test login to check that the keys work. A key that can only read buckets is enough to browse and download.

Termix checks every login every few minutes. You get one alert when a login stops working and one when it works again.

## Browsing and files

Pick a bucket to see its folders and objects. Click a name to see its size, type and details. Images and small text files are shown right there.

- Upload files with the Upload button or by dropping them on the list. Files over 8 MB are sent in parts, so big files work.
- Upload folder keeps the folder structure.
- Download saves the object. Interrupted downloads can resume.
- Rename or move changes the full name of an object or folder. Copy makes a second one. Folders are copied one object at a time.
- Deleting a folder deletes everything inside it.
- Temporary link makes a link that works without keys for 1 hour, 1 day or 7 days, and copies it to your clipboard. The link is saved in the audit log.

## Bucket settings

Open a bucket and use the Settings tab to change:

- Versioning. Once on, it can only be suspended.
- Lifecycle rules that delete old objects, old versions or unfinished uploads.
- CORS rules for browser access.
- Bucket policy as JSON.
- Tags.
- Encryption of new objects on the server.
- Public access blocks.

Not every service supports every setting. A setting the service does not support says so instead of failing.

## Size and limits

Termix counts the objects and bytes of every bucket once a day and keeps 90 days of history. Use Count now in the Usage tab to count right away. Very large buckets are counted up to a page limit and marked as a partial count.

Set a size or object limit in the Settings tab. Termix sends an alert once when the bucket goes over it.

## Permissions

| Permission | What it allows                                                           |
| ---------- | ------------------------------------------------------------------------ |
| View       | Open the tab, browse and download                                        |
| Edit       | Upload, copy, move, rename, delete and make temporary links              |
| Manage     | Add logins, create and delete buckets, change bucket settings and limits |

Admins have all three by default. Users can view. Logins are shared by everyone who can view, so give each login only the access you want others to have.


## Reference {#reference}

### Permissions

Give these to roles in **Settings**, **Roles**.

| Permission | Who has it at first | What it allows |
| --- | --- | --- |
| `object-storage.view` | admin, user | Open the Buckets tab, browse objects and download them. |
| `object-storage.edit` | admin | Upload, copy, move, rename and delete objects and make temporary links. |
| `object-storage.manage` | admin | Add storage logins, create and delete buckets, and change bucket settings. |

### Actions

Run these from Operations Center, Automations, the CLI (`termix ops`), the phone app or the API. See [actions](/develop/operations).

| Action | Runs on | Risk | Inputs |
| --- | --- | --- | --- |
| `object-storage.list-accounts`<br />List storage logins | The server | Read only |  |
| `object-storage.list-buckets`<br />List buckets | The server | Read only | `account` |
| `object-storage.usage`<br />Check bucket limits | The server | Read only |  |
| `object-storage.list-objects`<br />List objects | The server | Read only | `account`, `bucket`, `prefix` |
| `object-storage.create-bucket`<br />Create a bucket | The server | Changes | `account`, `name` |
| `object-storage.delete-object`<br />Delete an object | The server | Destructive | `account`, `bucket`, `key` |
| `object-storage.share`<br />Make a temporary link | The server | Changes | `account`, `bucket`, `key`, `seconds` |

### Capabilities

What the plugin's code is allowed to do. Termix shows this list before you install it. See [capabilities](/develop/reference/capabilities) for all of them.

| Capability | Risk | What it means |
| --- | --- | --- |
| `network:outbound` | Medium | Reach the internet. It can send requests to outside services. |
| `network:serve` | Medium | Accept connections. It opens a port on the Termix server. |
| `notify:send` | Medium | Send alerts. To you or other users, and through the channels they set up. |
| `operations:provide` | Medium | Offer actions. Its actions can be run from Automations, the CLI, the phone app and other places, by people allowed to use them. |
| `db:own` | Low | Store its own data. Kept in its own tables, separate from other plugins. |
| `kv:own` | Low | Remember small settings. Kept separate from other plugins. |
| `secrets:own` | Low | Store its own secrets. Encrypted by Termix. The plugin never holds the key. |
| `ui:surface` | Low | Add its own screens. Tabs, panels and settings you can hide later. |

### Services

Services are how plugins call each other. Plugin authors can use these.

| Provides | Version | Permission |
| --- | --- | --- |
| `object-storage.files` | 1.0.0 | `object-storage.view` |

### API

The plugin's HTTP routes are in the [API reference](/api/object-storage/object-storage-api).

### Platforms

Linux, Windows, macOS


## Changelog {#changelog}

### 1.2.0

#### Added

- Other plugins can keep small files in your buckets, like Import and Export's host backups. They use your own access: reading needs view and writing needs edit

### 1.1.0

#### Added

- More buckets on a login: add buckets by name that the service does not list, for keys that can reach a bucket but not list them

#### Changed

- Runs in its own process on Termix 26.11.2 and later, with no access to the server beyond what Termix allows it
- Its process stops when it has nothing to watch or run, and Termix starts it again when there is work, which saves memory on Termix 26.11.2 and later

### 1.0.0

#### Added

- A Buckets tab to browse and manage S3-compatible object storage
- Works with Amazon S3, MinIO, Cloudflare R2, Backblaze B2, Wasabi, DigitalOcean Spaces, Hetzner and other S3-compatible services
- Folders, upload (large files go in parts), download with resume, preview for images and text
- Copy, move, rename and delete for objects and whole folders
- Temporary links to share an object
- Create and delete buckets, and edit versioning, lifecycle rules, CORS, policy, tags, encryption and public access
- A daily size history for every bucket and alerts when a bucket passes its limit or a login stops working
- Actions for the assistant, rules and the CLI, and a dashboard card
