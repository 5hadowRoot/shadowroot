---
title: "TryHeartMe — Shop"
date: "2026-12-15"
platform: "TryHackMe"
category: "Web"
summary: "Exploiting improper JWT signature verification on a Python Werkzeug web app to change the user role to admin, inflate account credits, and unlock the hidden gift flag."
seoDescription: "TryHackMe TryHeartMe Shop writeup covering Nmap enumeration and JWT token manipulation for admin authorization bypass."
challengeDetails: "Web exploitation challenge on TryHackMe involving a Python/Werkzeug shopping application vulnerable to JWT authorization bypass."
tags: ["tryhackme", "web", "jwt", "auth-bypass", "nmap"]
flag: "THM{v4l3nt1n3_jwt_c00k13_t4mp3r_4dm1n_sh0p}"
references: ["https://jwt.io", "https://nmap.org"]
draft: false
---

## Enumeration

I used **Nmap** to scan the target and found 2 open services:

- **22/tcp** — SSH
- **5000/tcp** — HTTP

```text
Starting Nmap 7.99 ( [https://nmap.org](https://nmap.org) ) at 2026-07-14 05:23 -0400
Nmap scan report for 10.48.152.97
Host is up (0.078s latency).
Not shown: 998 closed tcp ports (reset)
PORT     STATE SERVICE VERSION
22/tcp   open  ssh     OpenSSH 9.6p1 Ubuntu 3ubuntu13.14 (Ubuntu Linux; protocol 2.0)
| ssh-hostkey: 
|   256 aa:64:ea:9d:42:14:36:6f:66:ee:e8:ae:9f:f3:92:fd (ECDSA)
|_  256 18:84:c2:eb:fb:5c:a2:64:92:03:f0:1c:18:23:08:96 (ED25519)
5000/tcp open  http    Werkzeug httpd 3.0.1 (Python 3.12.3)
|_http-title: TryHeartMe — Shop
|_http-server-header: Werkzeug/3.0.1 Python/3.12.3
Service Info: OS: Linux; CPE: cpe:/o:linux:linux_kernel
```

---

## Port 5000 (HTTP) — JWT Token Manipulation

Visiting the web application on port `5000` presents options to **login** and **register**. After creating an account, the server assigns a **JWT token** stored in a cookie.

Decoding the JWT cookie on `jwt.io` reveals two interesting fields in the payload:

- `role` — currently set to `user`
- `credit` — used to purchase gifts from the shop (starting at `0`)

![Decoded JWT payload on jwt.io showing role and credit fields](https://github.com/user-attachments/assets/caa26f6d-3ead-4f41-8c20-a3c8c10ea7c4)

I modified the payload by changing `role` from `user` to `admin` and raising `credit` from `0` to `5000`. Next, I opened browser **DevTools** and replaced the existing cookie with the newly crafted JWT token.

![Replacing the JWT cookie in browser DevTools](https://github.com/user-attachments/assets/65cf1762-fb2c-428b-8a74-c9803be1bc7b)

After refreshing the page with the tampered cookie, the hidden gift became visible. Clicking on it revealed the flag directly on screen.

![Hidden gift unlocked displaying the TryHackMe flag](https://github.com/user-attachments/assets/ec317179-3602-439a-a0be-4a81f6b86a98)

**FLAG:** `THM{v4l3nt1n3_jwt_c00k13_t4mp3r_4dm1n_sh0p}`

---

## Vulnerability Summary

- **Bug Exploited:** JWT Token Manipulation
- **Vulnerability:** JWT Authorization Bypass due to Improper Signature Verification

> The application used a JSON Web Token (JWT) for authorization. After decoding the token, I modified the `role` claim from `user` to `admin` and re-encoded it. Since the server failed to properly validate the JWT signature, it accepted the forged token, resulting in an authorization bypass and granting administrative privileges.

## Tools Used

- **Nmap** — Port and service enumeration
- **JWT Token Decoder (`jwt.io`)** — Inspecting and modifying JWT claims
- **Browser DevTools** — Replacing the session cookie
