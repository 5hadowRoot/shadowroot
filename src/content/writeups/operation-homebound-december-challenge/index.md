---
title: "OPERATION HOMEBOUND — December Challenge"
date: "2026-12-14"
platform: "OSINT UK"
category: "OSINT"
summary: "Full 7-part OSINT investigation tracing Andrea's weekend trip across London — from Stratford Station and Travelodge Waterloo to the Union Jack Club, Stansted bus route A9, and her return flight to Alicante."
seoDescription: "Complete OSINT UK Operation Homebound December Challenge writeup covering geolocation, hotel floor verification, event attribution, bus timetable correlation, and flight tracking."
challengeDetails: "7-part fictional missing-person OSINT investigation spanning geolocation, reverse image search, review analysis, event research, transit timetables, and aviation tracking."
tags: ["osint", "geolocation", "osintuk", "flight-tracking", "london"]
flag: "osintuk{LS1411}"
references: ["https://www.google.com/maps", "https://www.tripadvisor.com", "https://wapi.org"]
draft: false
---

> **Disclaimer:** This is a fictional scenario. All names are made up for this CTF. Please do not contact any of the people, venues, or organisations involved.

---

## Challenge 1: Mind the Gap

It's Tuesday 24 November. Andrea lives alone in Alicante and is always off travelling somewhere. On Friday 20 November she told her sister, Lucía, that she was heading to an event to meet some friends, and would be back on Sunday.

Nobody has heard from her since Sunday morning, and on Monday she didn't turn up for work. Lucía lives hours away and has reported her missing. Officers knocked at Andrea's flat but got no answer, and with nothing else to go on, they've logged it as low risk. Lucía doesn't know where Andrea went, who the friends are or how to reach them, and no airline will tell her anything.

Andrea always said that if she ever went missing, you're the one she'd want looking. Lucía has sent you every photo and message Andrea sent her over the weekend.

> "I don't even know what country she's in. Please, anything you can find." — Lucía

Andrea's first message arrived at 14:36 on Friday: this photo and *"¡Ya estoy aquí!"*

**Task:** Which station was this photo taken at?

**Answer format:**
- Use the `osintuk{answer}` format.
- Not case sensitive.
- Replace spaces with underscores (e.g. `osintuk{oshamambe}`).

![Challenge 1 original station photo](https://github.com/user-attachments/assets/f36dbfd1-4281-40b6-b412-9f453b2eb572)

In this challenge image, I looked closely and noticed 2 things which helped me geolocate this station:

1. A man holding a Primark shopping bag.
2. Jubilee Line written on the train.

![Highlighted clues showing Primark bag and Jubilee Line](https://github.com/user-attachments/assets/1f2b2f0d-7c2c-41aa-b481-c6d0aac072e8)

I searched for Primark stores near the Jubilee line and found a list of candidate stations.

![List of Primark stores near the Jubilee Line](https://github.com/user-attachments/assets/a5ef1a22-4367-4b79-8426-c7c568404aa2)

I checked the first station — **Stratford Station** — and opened Street View. Everything visible in the challenge image matches Street View.

![Stratford Station Street View verification](https://github.com/user-attachments/assets/94e1f479-4157-4941-8ac8-094e722392ac)

`FLAG: osintuk{stratford}`

---

## Challenge 2: Room With a View

Later that afternoon, Andrea sent this with *"Vistas desde la habitación 😍"*

**Task:** Where was Andrea staying?
**Answer format:** Place a pin on the map.

![Challenge 2 view from Andrea's room](https://github.com/user-attachments/assets/2e9d8fe3-6cca-48b7-8702-4df4597209ac)

I reverse searched this image on Google Lens and found the name of the location.

![Google Lens reverse image search results](https://github.com/user-attachments/assets/1b05744c-3753-418a-bfcf-3704f755e2fb)

![Matching hotel reference image](https://github.com/user-attachments/assets/a79b03f3-e3d7-4ec5-ae75-5f817590b0fb)

Then I searched it on Google Maps and, after matching the surroundings, found the exact location of the image.

![Google Maps pin at Travelodge London Central Waterloo](https://github.com/user-attachments/assets/2e96afec-fd3d-425f-b9ef-908cb7334e73)

`FLAG: 51.5004857225,-0.1072955855`

---

## Challenge 3: Going Up

Hotels won't share anything about their guests, so everything we know about Andrea's stay has to come from what she sent.

**Task:** Which floor was Andrea's room on?

**Answer format:**
- Use the `osintuk{answer}` format.
- Numbers only (e.g. `osintuk{42}`).

We already know the name of the hotel is **Travelodge London Central Waterloo**. I checked the total number of floors in this hotel and initially found a listing saying 5 floors.

Since the image is taken from the top floor, I tried `5` as the answer, but it was incorrect. Thinking the hotel might have more floors, I checked the reviews on TripAdvisor.

I searched `"9th floor"` in the reviews section with no results, then searched for `"8th floor"` and found multiple reviews confirming the hotel has 8 floors.

![TripAdvisor reviews confirming the 8th floor](https://github.com/user-attachments/assets/e9648105-965d-4a35-aa94-274190421e10)

`FLAG: osintuk{8}`

---

## Challenge 4: Dress Code Applies

On Saturday morning, Andrea sent this photo with *"¡Ya estamos! El evento es aquí."*

**Task:** What is the domain of the organisation that hosted the event on Saturday the 21st?

**Answer format:**
- Use the `osintuk{answer}` format.
- Not case sensitive.
- Domain only, without `https://` or `www.` (e.g. `osintuk{example.com}`).

![Challenge 4 event venue photo](https://github.com/user-attachments/assets/987720b3-9cf9-4d81-b3ec-0896fa8665fa)

This image is from the **Union Jack Club**. Next, we need to find the domain of the event organizer.

![Union Jack Club verification](https://github.com/user-attachments/assets/0459f032-c23a-40a8-a217-ba2da02002a0)

I searched for events hosted at the Union Jack Club on 21st November 2026 and found the organisation hosting the event on that date.

![Event search result for 21 November 2026](https://github.com/user-attachments/assets/2aea094f-174b-41e0-bf3b-10c7f01aad30)

![Event invitation card](https://github.com/user-attachments/assets/ab3487c9-a277-4fb1-837b-34d43e82884a)

*Invitation Card.*

`FLAG: osintuk{wapi.org}`

---

## Challenge 5: Small Talk

> **Reminder:** This story is fictional. The speakers aren't involved and have no special information, so please don't contact them.

Later on Saturday, Andrea messaged: *"¡Acabo de hablar con la última ponente, la del pódcast!"* If they spoke at the event, she saw Andrea on Saturday.

**Task:** Who was the speaker Andrea talked to?

**Answer format:**
- Use the `osintuk{answer}` format.
- Not case sensitive.
- Replace spaces with underscores (e.g. `osintuk{john_smith}`).

I checked the list of speakers for that event on the official website and found the final speaker talking about the podcast.

![Official speaker list identifying Vicky Baker](https://github.com/user-attachments/assets/117eda01-13be-4dc1-834c-2b1497051546)

`FLAG: osintuk{Vicky_Baker}`

---

## Challenge 6: Made It x

At 06:16 on Sunday, Andrea sent this photo with *"¡El autobús ya sale! Nos vemos luego x"*

**Task:** Where was this photo taken?
**Answer format:** Place a pin on the map.

![Challenge 6 photo taken inside the bus](https://github.com/user-attachments/assets/9864ee7f-ed9b-494b-ae4d-abb98bcb27c6)

In this image, we can see the bus is heading towards Stansted Airport on route **A9**, and the display inside the bus gives several key clues:

- **The tiny blue clock above the screen:** Shows `06:16`, confirming it matches the exact time Andrea sent the message.
- **The top line inside the screen:** Shows the route icon on the left (`A9`) heading toward **Stansted Airport**.
- **The big middle text (the biggest clue):** Even though it is slightly out of focus, the layout clearly matches a word, a longer word in brackets, a dash, and another word — **London (Stratford) - Montfichet**. Compared against other A9 stops (like Whitechapel, Bow, or Canary Wharf), only Stratford - Montfichet fits those letter shapes and lengths.
- **The bottom bar:** Shows a dark box saying `Departs` followed by a white box with the scheduled time (`06:15`), and a red bar on the right.

With the route and destination identified, I checked the timetables for buses running on route A9 and found the exact service arriving at London (Stratford) at `06:06` and departing at `06:15` — matching the screen and explaining why Andrea texted *"The bus is leaving now!"* at `06:16` (one minute past scheduled departure).

![A9 bus timetable matching 06:15 departure from Stratford](https://github.com/user-attachments/assets/701ee9d5-1c6b-4c77-881a-25f39af08cc4)

I searched the stop on Google Maps and pinpointed the exact spot.

![Google Maps pin for Stratford Montfichet bus stop](https://github.com/user-attachments/assets/5bf00fb6-c46c-4cb7-9a3f-c0fe60900bb1)

`FLAG: 51.5441330780,-0.0040403891`

---

## Challenge 7: Final Boarding Call

Andrea's last message came at 08:52 on Sunday: this photo, and nothing since. Lucía wants to give the police one solid lead: the flight Andrea was due to be on. It decides whether they start looking in England or in Spain.

**Task:** What is the flight number of the flight Andrea was due to fly home to Alicante on?

**Answer format:**
- Use the `osintuk{answer}` format.
- Not case sensitive.
- No spaces (e.g. `osintuk{qq0001}`).

![Challenge 7 aircraft tail photo showing callsign G-DRTU](https://github.com/user-attachments/assets/054e88a8-044f-4418-818e-5500e9adff3e)

In the challenge image, the aircraft registration is visible on the tail: **`G-DRTU`**.

I checked the flight history for `G-DRTU` from London Stansted to Alicante and found the matching flight on 22 November 2026.

![Flight history for G-DRTU showing LS1411](https://github.com/user-attachments/assets/57fea000-0f61-4d9d-9dcc-d9a6492ea3ea)

`FLAG: osintuk{LS1411}`

---

And that's a wrap! 🎯 Another challenge down, another flag captured, and a few brain cells lost in the process. 💀 If you enjoyed the writeup, share it with your fellow CTF enthusiasts. If you spot any mistakes or have questions, feel free to reach out to me on Discord or Instagram — I'm always happy to discuss!

Until the next hunt, keep hacking, keep learning, and may your flags be valid on the first try (unlike mine sometimes). 😂

**GGs! — ShadowRoot | FL4GHUN73RS ⚡**

📩 Discord: `@shadowroot5`
📸 Instagram: `@shadowroot._`
