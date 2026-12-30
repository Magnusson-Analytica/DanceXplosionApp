# What the website measures

All tracking lives in `src/services/analytics.js` and goes to the **Dance Xplosion** project (773689) in the Magnusson Analytica Sandbox workspace in Amplitude. Nothing is sent before a visitor accepts analytics cookies. Names, phone numbers and message text are never sent.

## The path to a conversion

`Page Viewed` → `Enquiry Started` → `Contact Channel Opened`

`Contact Channel Opened` is the conversion. It means WhatsApp opened with a message ready, or a phone number was tapped. The website can't see whether the message was sent, so compare it with the messages that arrive.

## Events

| Event | When | Properties |
| --- | --- | --- |
| Enquiry Started | A contact button was pressed, or the beginners' form was first used | `enquiry_topic`, `enquiry_detail`, `cta_location` |
| Contact Channel Opened | WhatsApp, the phone or a registration form was opened | the same, plus `channel` and `coming_as` (beginners' form) |
| Sign Up Link Clicked | A button that leads to the sign-up section or form | `cta_location` |
| Section Viewed | A section stayed mid-screen for one second, once per page visit | `section_name` |
| Question Opened | A question in the FAQ was opened | `question_text` |
| Outbound Link Clicked | Map, Instagram, Facebook or students' app link | `link_type`, `cta_location` |
| Form Error Shown | The beginners' form was sent without a name | `error_type`, `cta_location` |
| WhatsApp Retry Clicked | "Nu s-a deschis?" was pressed, so WhatsApp probably failed to open | `enquiry_topic`, `cta_location` |

Every event also carries `landing_page` (the first page of the visit) and `came_from_ad`. Amplitude adds page views, sessions, clicks, page speed, frustrated clicks and visit recordings by itself. Typed text is masked in recordings.

`enquiry_topic` is one of: `salsa_bachata_beginners`, `kizomba_beginners`, `salsa`, `bachata`, `kizomba`, `kids`, `kids_open_weekend`, `wedding`, `private_lessons`, `other_class`, `general`.

## Links for ads and posts

An ad counts as an ad only if its link has `utm_medium=paid`:

`https://www.dancexplosionacademy.ro/incepatori?utm_source=meta&utm_medium=paid&utm_campaign=incepatori-ian27`

For posts and profile links use `utm_medium=social`.

## Leaving the team out

Open `https://www.dancexplosionacademy.ro/?echipa=da` once on each device and browser. `?echipa=nu` undoes it.
