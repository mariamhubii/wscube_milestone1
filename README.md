# TECHNOVA 2027 – Discover. Innovate. Create.

TECHNOVA 2027 is a website for a fictional one-day technology festival in Antwerp, Belgium.
I made it for **Milestone 1 – Web Foundation Full Stack + AI Engineering**, **Option B: Event / Fest Microsite**.

- **Live website:** ADD-YOUR-VERCEL-LINK-HERE
- **GitHub repository:** https://github.com/mariamhubii/wscube_milestone1

## Event concept

- **Event:** TECHNOVA 2027, a festival about Artificial Intelligence, web development, cybersecurity, software engineering and startups
- **Date:** 20 March 2027, 09:00 – 17:00
- **Venue:** Flanders Meeting & Convention Center Antwerp, Koningin Astridplein 20-26, 2018 Antwerpen, Belgium
- **For:** students, developers and technology lovers

The speakers, ticket prices and sponsors are fictional. The venue is a real place.

## Pages

| Page | File | What is on it |
|---|---|---|
| Home | `index.html` | Hero with date and venue, countdown strip, about, highlights, featured speakers, 3 ticket tiers, venue with map, sponsors, call-to-action |
| Schedule | `2_page.html` | Programme from 09:00 to 17:00 with time, title, description, speaker and category |
| Speakers | `3_page.html` | 6 speaker cards with photo, name, job, short bio and topic |
| Register | `4_page.html` | Registration form with name, email, phone, ticket type and Terms & Conditions |

## Features

- Semantic HTML: `header`, `nav`, `main`, `section`, `article`, `footer`, `form`, `fieldset`, `label`
- One `h1` on every page and a correct heading order
- **CSS Grid** for the ticket cards, speaker cards, highlights, schedule items and venue info boxes
- **Flexbox** for the navigation, buttons, countdown strip and sponsors strip (with `flex-wrap`)
- Mobile-first responsive design with Tailwind `sm:`, `md:` and `lg:` classes
- Dark / light mode toggle (dark is the default, the choice is saved in `localStorage`)
- Hover and keyboard focus styles on links, buttons and form fields
- Accessible form: every input has a linked `label`, correct input types and `required`

## Technologies

- HTML5
- Tailwind CSS (CDN)
- A small JavaScript file for the dark / light toggle (`js/main.js`)
- Font Awesome icons
- Git, GitHub and Vercel

## How to run

1. Download or clone the repository:
   `git clone https://github.com/mariamhubii/wscube_milestone1.git`
2. Open `index.html` in a browser. No installation is needed.

## Folder structure

```
├── index.html        Home
├── 2_page.html       Schedule
├── 3_page.html       Speakers
├── 4_page.html       Register
├── css/style.css
├── js/main.js
└── assets/images/    logo, hero picture, speaker photos, sponsor logos, screenshots
```

## Screenshots

![Home page](assets/images/screenshots/home.png)
![Schedule page](assets/images/screenshots/schedule.png)
![Speakers page](assets/images/screenshots/speakers.png)
![Register page](assets/images/screenshots/register.png)

## Credits

- Speaker photos: free photos from [Pexels](https://www.pexels.com/)
- Logo, hero picture and sponsor logos: made for this project
- Design inspiration: real tech conference websites such as Devoxx Belgium and Web Summit (no code copied)
