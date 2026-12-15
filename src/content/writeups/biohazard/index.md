---
title: "Biohazard — TryHackMe"
date: "2026-12-15"
platform: "TryHackMe"
category: "Web"
summary: "Complete walkthrough of the Resident Evil-themed TryHackMe Biohazard room covering web enumeration, multi-layer cipher decoding, FTP & steganography, and SSH access to capture the root flag."
seoDescription: "TryHackMe Biohazard room complete writeup covering Nmap recon, mansion web endpoints, Base64/Base32/Base58/ROT13/Vigenere decoding, stegseek, exiftool, binwalk, GPG decryption, and root flag."
challengeDetails: "Multi-stage TryHackMe room combining web exploration, classical and encoding ciphers, FTP enumeration, image steganography, GPG decryption, and SSH lateral movement."
tags: ["tryhackme", "biohazard", "web", "cryptography", "steganography", "ftp", "ssh", "nmap"]
flag: "3c5794a00dc56c35f2bf096571edf3bf"
references: ["https://tryhackme.com", "https://gchq.github.io/CyberChef/"]
draft: false
---

## Nmap Scan & Enumeration

```text
Nmap scan report for 10.48.168.70
Host is up (0.084s latency).
Not shown: 997 closed tcp ports (reset)
PORT   STATE SERVICE VERSION
21/tcp open  ftp     vsftpd 3.0.3
22/tcp open  ssh     OpenSSH 7.6p1 Ubuntu 4ubuntu0.3 (Ubuntu Linux; protocol 2.0)
| ssh-hostkey: 
|   2048 c9:03:aa:aa:ea:a9:f1:f4:09:79:c0:47:41:16:f1:9b (RSA)
|   256 2e:1d:83:11:65:03:b4:78:e9:6d:94:d1:3b:db:f4:d6 (ECDSA)
|_  256 91:3d:e4:4f:ab:aa:e2:9e:44:af:d3:57:86:70:bc:39 (ED25519)
80/tcp open  http    Apache httpd 2.4.29 ((Ubuntu))
|_http-server-header: Apache/2.4.29 (Ubuntu)
|_http-title: Beginning of the end
Service Info: OSs: Unix, Linux; CPE: cpe:/o:linux:linux_kernel
```

**Open Ports:**
- **21/tcp** — FTP (`vsftpd 3.0.3`)
- **22/tcp** — SSH (`OpenSSH 7.6p1`)
- **80/tcp** — HTTP (`Apache httpd 2.4.29`)

---

## Recon on Port 80 (Web) — The Mansion

Image found on the website:

![Homepage banner image](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image.png)

Details below the image:

> July 1998, Evening  
> The STARS alpha team, Chris, Jill, Barry, Weasker and Joseph is in the operation on searching the STARS bravo team in the nortwest of Racoon city.  
> Unfortunately, the team was attacked by a horde of infected zombie dog. Sadly, Joseph was eaten alive.  
> The team decided to run for the nearby mansion and the nightmare begin.........

We found the name of the team in this operation: **STARS alpha team**.

The homepage contained a story introducing the scenario. Clicking on the **Mansion** link redirected us to:

```text
[http://10.48.168.70/mansionmain/](http://10.48.168.70/mansionmain/)
```

This appeared to be the main area of the mansion and served as the next stage of the challenge. After reaching `/mansionmain/`, I examined the page source and discovered the following:

![Page source of /mansionmain/](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-1.png)

### Dining Room (`/diningRoom/`)

Navigating to `/diningRoom/` presented the following description:

> After reaching the room, Jill and Barry started their investigation. Blood stains could be found near the fireplace, raising concerns that they might belong to Chris. During the investigation, Jill was unable to find any empty shell casings, suggesting that another room might contain additional clues. An emblem was mounted on the wall, and the page provided an option to take it.

The page included a **YES** option to collect the emblem, indicating that it could be an important item for progressing further in the challenge.

![Dining Room page with emblem prompt](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-2.png)

After clicking **YES**, we are redirected to `http://10.48.168.70/diningRoom/emblem.php`, where we find the emblem flag for this room:

**FLAG:** `emblem{fec832623ea498e20bf4fe1821d58727}`

![Emblem flag found on emblem.php](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-3.png)

Examining the source code of `/diningRoom/` revealed a Base64-encoded value. After identifying it as Base64, the next step was to decode it and analyze the resulting output for potential clues.

![Base64 string in /diningRoom/ source code](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-5.png)

Let's decode this Base64 string:

![Decoded Base64 revealing /teaRoom/](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-6.png)

This means our next endpoint is `/teaRoom/`.

### Tea Room (`/teaRoom/`)

When we visit `/teaRoom/`, we see this description:

> What the freak is this! This doesn't look like a human.  
> The undead walk toward Jill. Without wasting much time, Jill fire at least 6 shots to kill that thing.  
> In addition, there is a body without a head laying down the floor.  
> After the investigation, the body belong to kenneth from Bravo team. What happened here?  
> After a jiff, Barry broke into the room and found out the truth. In addition, Barry give Jill a Lockpick.  
> Barry also suggested that Jill should visit the `/artRoom/`.

![Tea Room page description](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-8.png)

After clicking on **Lockpick**, we are redirected to a page where we find our second flag:

**FLAG:** `lock_pick{037b35e2ff90916a9abf99129c8e1837}`

![Lockpick flag](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-7.png)

### Art Room (`/artRoom/`)

In the previous description we found our next endpoint: `/artRoom/`.

![Art Room page](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-9.png)

After clicking **YES**, we are redirected to `http://10.48.168.70/artRoom/MansionMap.html`, which gives us all the rooms of the mansion:

![Mansion Map listing all room endpoints](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-10.png)

```text
/diningRoom/
/teaRoom/
/artRoom/
/barRoom/
/diningRoom2F/
/tigerStatusRoom/
/galleryRoom/
/studyRoom/
/armorRoom/
/attic/
```

### Bar Room (`/barRoom/`)

We already visited `diningRoom`, `teaRoom`, and `artRoom`. Moving to `/barRoom/`, it asks for the `lock_pick` flag to open the door:

![Bar Room lockpick prompt](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-11.png)

Description inside the Bar Room:

> what a messy bar room  
> A piano can be found in the bar room  
> Play the piano?  
> Also, you found a note that written as "moonlight somata", read it? READ

![Bar Room piano and note page](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-12.png)

After clicking **READ**, we are redirected to `http://10.48.168.70/barRoom357162e3db904857963e6e0b64b96ba7/musicNote.html`, where we find a Base32-encoded string:

![Base32 string on musicNote.html](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-13.png)

Let's decode this Base32 string:

![Decoded Base32 music sheet flag](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-14.png)

**FLAG:** `music_sheet{362d72deaf65f5bdc63daece6a1f676e}`

After entering the `music_sheet` flag in the input box of `barRoom`, we are redirected to the **secret bar room**:

![Secret bar room prompt](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-15.png)

> Description of secret bar room: There is a gold emblem embedded on the wall. Will you take it? YES

After clicking **YES**, we are redirected to a page with our next flag:

![Gold emblem flag](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-16.png)

**FLAG:** `gold_emblem{58a8c41a9d08b8a4e38d02a4d7ff4843}`

### Dining Room 2F (`/diningRoom2F/`)

> Description of diningRoom2F: Once Jill reach the room, she saw a tall status with a shiining blue gem on top of it. However, she can't reach it.

There is nothing clickable on the page, so we view the page source:

![ROT13 cipher in /diningRoom2F/ source code](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-17.png)

We see a **ROT13 cipher** — let's decode it:

![Decoded ROT13 message](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-18.png)

```text
You get the blue gem by pushing the status to the lower floor. The gem is on the diningRoom first floor. Visit sapphire.html
```

Visiting `sapphire.html` gives us the blue jewel flag:

![Blue jewel flag on sapphire.html](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-19.png)

**FLAG:** `blue_jewel{e1d457e96cac640f863ec7bc475d48aa}`

### Emblem Swap & Shield Key

When we refresh the secret bar room, we see an input field asking for an emblem flag:

![Secret bar room emblem input](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-20.png)

Enter the emblem flag found earlier in `/diningRoom/` (`emblem{fec832623ea498e20bf4fe1821d58727}`). Submitting redirects us to `http://10.48.168.70/barRoom357162e3db904857963e6e0b64b96ba7/emblem_slot.php`, revealing the name **`rebecca`**:

![Name rebecca revealed on emblem_slot.php](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-21.png)

Next, enter the gold emblem flag (`gold_emblem{58a8c41a9d08b8a4e38d02a4d7ff4843}`) in the input box of `/diningRoom/`:

![Dining room gold emblem input](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-22.png)

This redirects us to `http://10.48.168.70/diningRoom/emblem_slot.php`, where we find an encoded string:

```text
klfvg ks r wimgnd biz mpuiui ulg fiemok tqod. Xii jvmc tbkg ks tempgf tyi_hvgct_jljinf_kvc
```

![Vigenere cipher on diningRoom emblem_slot.php](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-23.png)

It is a **Vigenère Cipher**, so we decrypt it using the key **`rebecca`** found in the bar room:

![Vigenere cipher decrypted with key rebecca](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-24.png)

> Decrypted: `there is a shield key inside the dining room. The html page is called the_great_shield_key`

Now visit `http://10.48.168.70/diningRoom/the_great_shield_key.html`:

![Shield key flag](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-25.png)

**FLAG:** `shield_key{48a7a9227cd7eb89f0a062590798cbac}`

### Collecting the 4 Crests

#### Crest 1 — Tiger Statue Room (`/tigerStatusRoom/`)

![Tiger Statue Room input prompt](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-26.png)

Enter the blue jewel flag in the input box to get redirected to `http://10.48.168.70/tigerStatusRoom/gem.php`:

![Crest 1 encoded string](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-27.png)

```text
S0pXRkVVS0pKQkxIVVdTWUpFM0VTUlk9
```

First, decode it from **Base64**:

![Crest 1 Base64 decoded to Base32](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-28.png)

Result: `KJWFEUKJJBLHUWSYJE3ESRY=` (Base32). Decode it again from **Base32**:

![Crest 1 Base32 decoded](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-29.png)

**Crest 1 Final String:** `RlRQIHVzZXI6IG`

#### Crest 2 — Gallery Room (`/galleryRoom/`)

![Gallery Room page](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-30.png)

Click **EXAMIN** to open `http://10.48.168.70/galleryRoom/note.txt`:

![Crest 2 encoded string on note.txt](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-31.png)

```text
GVFWK5KHK5WTGTCILE4DKY3DNN4GQQRTM5AVCTKE
```

Decode it from **Base32**:

![Crest 2 Base32 decoded to Base58](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-32.png)

Result: `5KeuGWm3LHY85cckxhB3gAQMD` (Base58). Decode it again from **Base58**:

![Crest 2 Base58 decoded](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-33.png)

**Crest 2 Final String:** `h1bnRlciwgRlRQIHBh`

#### Crest 3 — Armor Room (`/armorRoom/`)

![Armor Room shield key prompt](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-34.png)

Enter the `shield_key` flag to access `/armorRoom/`:

![Armor Room READ prompt](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-35.png)

Click **READ** to open `note.txt`:

![Crest 3 encoded string](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-36.png)

```text
MDAxMTAxMTAgMDAxMTAwMTEgMDAxMDAwMDAgMDAxMTAwMTEgMDAxMTAwMTEgMDAxMDAwMDAgMDAxMTAxMDAgMDExMDAxMDAgMDAxMDAwMDAgMDAxMTAwMTEgMDAxMTAxMTAgMDAxMDAwMDAgMDAxMTAxMDAgMDAxMTEwMDEgMDAxMDAwMDAgMDAxMTAxMDAgMDAxMTEwMDAgMDAxMDAwMDAgMDAxMTAxMTAgMDExMDAwMTEgMDAxMDAwMDAgMDAxMTAxMTEgMDAxMTAxMTAgMDAxMDAwMDAgMDAxMTAxMTAgMDAxMTAxMDAgMDAxMDAwMDAgMDAxMTAxMDEgMDAxMTAxMTAgMDAxMDAwMDAgMDAxMTAwMTEgMDAxMTEwMDEgMDAxMDAwMDAgMDAxMTAxMTAgMDExMDAwMDEgMDAxMDAwMDAgMDAxMTAxMDEgMDAxMTEwMDEgMDAxMDAwMDAgMDAxMTAxMDEgMDAxMTAxMTEgMDAxMDAwMDAgMDAxMTAwMTEgMDAxMTAxMDEgMDAxMDAwMDAgMDAxMTAwMTEgMDAxMTAwMDAgMDAxMDAwMDAgMDAxMTAxMDEgMDAxMTEwMDAgMDAxMDAwMDAgMDAxMTAwMTEgMDAxMTAwMTAgMDAxMDAwMDAgMDAxMTAxMTAgMDAxMTEwMDA=
```

Decode it from **Base64** to get Binary:

![Crest 3 Base64 decoded to Binary](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-37.png)

```text
00110110 00110011 00100000 00110011 00110011 00100000 00110100 01100100 00100000 00110011 00110110 00100000 00110100 00111001 00100000 00110100 00111000 00100000 00110110 01100011 00100000 00110111 00110110 00100000 00110110 00110100 00100000 00110101 00110110 00100000 00110011 00111001 00100000 00110110 01100001 00100000 00110101 00111001 00100000 00110101 00110111 00100000 00110011 00110101 00100000 00110011 00110000 00100000 00110101 00111000 00100000 00110011 00110010 00100000 00110110 00111000
```

Decode **Binary** to get Hex:

![Crest 3 Binary decoded to Hex](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-38.png)

Decode **Hex**:

![Crest 3 Hex decoded](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-39.png)

**Crest 3 Final String:** `c3M6IHlvdV9jYW50X2h`

#### Crest 4 — Attic (`/attic/`)

Similar to `/armorRoom/`, enter the `shield_key` flag to unlock `/attic/`:

![Attic room shield key unlocked](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-40.png)

Click the **READ** button:

![Crest 4 encoded string](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-41.png)

```text
gSUERauVpvKzRpyPpuYz66JDmRTbJubaoArM6CAQsnVwte6zF9J4GGYyun3k5qM9ma4s
```

Decode it from **Base58** to get Hex:

![Crest 4 Base58 decoded to Hex](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-42.png)

Result: `70 5a 47 56 66 5a 6d 39 79 5a 58 5a 6c 63 67 3d 3d` (Hex). Decode **Hex**:

![Crest 4 Hex decoded](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-43.png)

**Crest 4 Final String:** `pZGVfZm9yZXZlcg==`

#### Combining All 4 Crests

Combine all four decoded crests together:

```text
RlRQIHVzZXI6IG + h1bnRlciwgRlRQIHBh + c3M6IHlvdV9jYW50X2h + pZGVfZm9yZXZlcg==
= RlRQIHVzZXI6IGh1bnRlciwgRlRQIHBhc3M6IHlvdV9jYW50X2hpZGVfZm9yZXZlcg==
```

Decode the combined **Base64** string to get the FTP credentials:

![Combined Base64 decoded to FTP credentials](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-44.png)

```text
FTP user: hunter, FTP pass: you_cant_hide_forever
```

---

## Recon on Port 21 (FTP) — The Guard House

Log in to FTP using the recovered credentials:

![FTP login with hunter credentials](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-45.png)

Check the available files on the FTP server with `ls`:

![Listing files on the FTP server](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-46.png)

I downloaded all the available photos and files locally to examine them one by one.

Reading `important.txt` reveals the hidden directory: **`/hidden_closet/`**

![Contents of important.txt revealing /hidden_closet/](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-47.png)

### Extracting the GPG Passphrase from the 3 Key Images

1. **`001-key.jpg`:** Used `stegseek` to extract the hidden file and read it with `cat`, getting: `cGxhbnQ0Ml9jYW`

![stegseek extraction on 001-key.jpg](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-48.png)

2. **`002-key.jpg`:** Used `exiftool` to inspect the metadata and found: `5fYmVfZGVzdHJveV9`

![exiftool metadata on 002-key.jpg](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-49.png)

3. **`003-key.jpg`:** Used `binwalk` to extract the embedded folder and read the text file inside, finding: `3aXRoX3Zqb2x0`

![binwalk extraction on 003-key.jpg](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-50.png)

Combine all three strings and decode from **Base64**:

```text
cGxhbnQ0Ml9jYW + 5fYmVfZGVzdHJveV9 + 3aXRoX3Zqb2x0
= cGxhbnQ0Ml9jYW5fYmVfZGVzdHJveV93aXRoX3Zqb2x0
-> plant42_can_be_destroy_with_vjolt
```

![Decoded Base64 GPG password](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-51.png)

Use `plant42_can_be_destroy_with_vjolt` as the passphrase to decrypt `helmet_key.txt.gpg`:

![Decrypting helmet_key.txt.gpg](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-52.png)

Reading the decrypted file reveals the helmet key flag:

![Helmet key flag](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-53.png)

**FLAG:** `helmet_key{458493193501d2b94bbab2e727f8db4b}`

---

## The Revisit — Study Room & Hidden Closet

Visit `/studyRoom/` and submit the `helmet_key` flag:

![Study Room helmet key prompt](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-54.png)

After entering the flag, we are redirected to a new page with an **EXAMINE** button:

![Study Room EXAMINE page](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-55.png)

Clicking **EXAMINE** downloads `doom.tar.gz`. Extracting the archive reveals the SSH username:

![SSH username inside doom.tar.gz](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-56.png)

```text
Username: umbrella_guest
```

Next, visit `/hidden_closet/` (from `important.txt`) and enter the `helmet_key` flag:

![Hidden closet page showing Enrico, MO disk 1, and wolf medal](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-57.png)

- Leader of STARS Bravo team: **`Enrico`**

Examining the **wolf medal** reveals the SSH password:

![Wolf medal revealing SSH password](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-58.png)

```text
Password: T_virus_rules
```

Examining **MO disk 1** reveals another **Vigenère cipher**:

![MO disk 1 Vigenere cipher](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-59.png)

```text
wpbwbxr wpkzg pltwnhro, txrks_xfqsxrd_bvv_fy_rvmexa_ajk
```

We need a key to decrypt this — let's keep it aside and connect via SSH first.

---

## Recon on Port 22 (SSH) — Underground Laboratory

Connect over SSH using `umbrella_guest` / `T_virus_rules`:

![Successful SSH login as umbrella_guest](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-60.png)

List all files and hidden directories with `ls -la`:

![ls -la showing .jailcell directory](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-61.png)

Move into `.jailcell` to see what is inside:

![Files inside .jailcell revealing traitor, Chris location, and key](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-62.png)

- Traitor: **`weasker`**
- Where you find Chris: **`jailcell`**
- Vigenère Key: **`albert`**

Now decrypt the **MO disk 1** Vigenère cipher using the key **`albert`**:

![Decrypted Vigenere cipher giving weasker password](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-63.png)

```text
password of weasker: stars_members_are_my_guinea_pig
```

Switch to / log in as `weasker`:

![Logged in as weasker](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-64.png)

Check the files with `ls -la`:

![weasker directory listing](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-65.png)

Read `weasker_note.txt`:

![Reading weasker_note.txt](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-66.png)

- Name of the ultimate form: **`Tyrant`**

Since `weasker` already has permission to read the root flag, no privilege escalation is needed:

![Reading the root flag](https://raw.githubusercontent.com/5hadowRoot/Tryhackme-Labs/main/Biohazard-Writeup-main/image-68.png)

**ROOT FLAG:** `3c5794a00dc56c35f2bf096571edf3bf`

---

## Quick Answers Summary

### The Mansion
- **Emblem flag:** `emblem{fec832623ea498e20bf4fe1821d58727}`
- **Lock pick flag:** `lock_pick{037b35e2ff90916a9abf99129c8e1837}`
- **Music sheet flag:** `music_sheet{362d72deaf65f5bdc63daece6a1f676e}`
- **Gold emblem flag:** `gold_emblem{58a8c41a9d08b8a4e38d02a4d7ff4843}`
- **Shield key flag:** `shield_key{48a7a9227cd7eb89f0a062590798cbac}`
- **Blue gem flag:** `blue_jewel{e1d457e96cac640f863ec7bc475d48aa}`
- **FTP username:** `hunter`
- **FTP password:** `you_cant_hide_forever`

### The Guard House
- **Hidden directory mentioned by Barry:** `/hidden_closet/`
- **Password for the encrypted file:** `plant42_can_be_destroy_with_vjolt`
- **Helmet key flag:** `helmet_key{458493193501d2b94bbab2e727f8db4b}`

### The Revisit
- **SSH login username:** `umbrella_guest`
- **SSH login password:** `T_virus_rules`
- **STARS Bravo team leader:** `Enrico`

### Underground Laboratory
- **Where you found Chris:** `jailcell`
- **Who is the traitor:** `weasker`
- **Login password for the traitor:** `stars_members_are_my_guinea_pig`
- **Name of the ultimate form:** `Tyrant`
- **Root flag:** `3c5794a00dc56c35f2bf096571edf3bf`

---

And that's a wrap! 🎉

Believe it or not, I finished the actual lab in just one day... but writing this writeup took me three days. 😭

Apparently, hacking the box was easier than explaining what I did to hack the box.

If this writeup helped you, taught you something new, or saved you from staring at the screen for hours, consider dropping a like. It costs you nothing, but it makes those extra three days of writing feel worth it. ❤️

**Final words:**

> "Finding the flag is temporary, but the knowledge you gain along the way stays with you forever."

Until the next challenge, keep learning, keep breaking things (legally), and never stop asking "What happens if I try this?"
