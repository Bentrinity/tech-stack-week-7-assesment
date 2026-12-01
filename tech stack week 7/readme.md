# HomeHub
HomeHub is a community-driven platform for homeowners and residents to discover and share home improvement ideas, everyday life hacks, DIY experiences, practical recommendations and useful resources. Your task is to build a coherent responsive front-end prototype for this product.
I created my own Minimum Viable Product by choosing features from the catalogue given to me in the brief.

## Contents

- [Project overview](#project-overview)
- [MVP feature checklist](#mvp-feature-checklist)
- [Post-MVP work](#post-mvp-work)
- [Testing evidence](#testing-evidence)
- [User journey](#user-journey)
- [Comparable platforms](#comparable-platforms)
- [Technology choices and future architecture](#technology-choices-and-future-architecture)
- [Accessibility, safety and legal considerations](#accessibility-safety-and-legal-considerations)
- [Project plan and reflection](#project-plan-and-reflection)
- [Risks and mitigations](#risks-and-mitigations)
- [Image credits](#image-credits)
- [References and image credits](#references-and-image-credits)
- [Generative AI declaration](#generative-ai-declaration)

## Project overview

The MVP's I selected hep the user; discover a home project, narrow down the list based on preference, inspect its photos and costs, and then use the community section to decide what to do next. Eighteen distinct PRD features are implemented in my current program. Feature IDs are counted once each; the same mock answer interactions are not counted as both F11 and F17.

In my previous README I claimed F20 (reporting content), but there is no report control or report handler in the current source due to it eing a mock , so  I removed F20  from the completed list. F11 and F17 were also both claimed; the prototype demonstrates answering a seeded question, which I recorded once as F17. F19 and F21 are included because the current source contains dedicated safety guidance and preference-based recommendations. F18 and F22 are also not claimed.

### Requirements

- A current desktop or mobile browser with JavaScript enabled.
- No Node.js, package installation, build step, server or database is required.
- All images and files should be kept in the same folder with the current folder and file names so the images can load as theyre supposed to.
- An internet connection is needed to load the remote Unsplash photographs; text and local interactions are in the project files.

### Start

1. Download or clone the project folder.
2. Open `homepage.html` for the welcome page, or `index.html` for project discovery.
3. To use the responsive navigation and local links, keep the HTML files, `app.js` and `styles.css` together in the same folder.

Alternatively, open the folder in Visual Studio Code and use an installed static-server extension such as Live Server. No `npm install` command is needed because the project has no package dependencies.

## MVP feature checklist

Each item below names the source evidence and a repeatable browser check. The testing status is reported separately in [Testing evidence](#testing-evidence);also just to note, a checklist entry means the code is present, not that a live browser test was completed during this README update.

| Current Status | Feature | Implementation evidence | Repeatable check |


| Implemented | **F01 — Homepage with featured tips and projects** | `homepage.html` contains the HomeHub introduction, featured entry points and project links. | Open `homepage.html`; check the hero and all three featured cards, then follow a project link. |

| Implemented | **F02 — Category-based browsing** | Category select and category matching can be found in `index.html` and `app.js` (`renderProjects`). | Choose Garden, then Decor; confirm the visible cards change to matching categories. |

| Implemented | **F03 — Keyword search** | Search input and case-insensitive matching in `app.js`. | Search for `door`, then a word that is not present; confirm matching cards and an empty result state. |

| Implemented | **F04 — Filtering and sorting** | Category, difficulty and sort controls are applied to the project list in `app.js`. | Combine a category and difficulty, then sort by lowest cost and quickest first; clear filters and confirm the default list returns. |

| Implemented | **F05 — Detailed post/project page** | `project.html` provides the detail mount; `app.js` selects the project using the `id` query parameter. | Use **View project** on two different cards and confirm each URL opens the corresponding project details. |

| Implemented | **F06 — Submit a tip, guide or recommendation** | `#tip-form` validates fields and renders an escaped tip preview in `app.js`. | Submit an empty/short tip, then a valid tip; confirm validation and an on-page preview. |

| Implemented | **F07 — Photographs and project galleries** | Project detail rendering and Previous/Next photo controls in `app.js`. | Open a project and use both photo controls; confirm the photo and counter change and wrap around. |

| Implemented | **F08 — Responsive desktop/mobile navigation** | Navigation markup in `index.html`, `homepage.html`, `project.html`; menu handler in `app.js`; small-screen styles in `styles.css`. | At a viewport narrower than 760px, open Menu, follow a link and confirm the menu closes; check desktop navigation at a wider viewport. |

| Implemented | **F09 — Registration and login pages** | `login.html`, `register.html` and `.demo-auth-form` validation in `app.js`, including password confirmation. | Submit invalid forms, then valid demo values; on registration, try mismatched passwords. No account should be created. |

| Implemented | **F10 — User profile page** | `profile.html` contains sample profile details and contributions. | Open the sample profile link in the footer; check profile details and recent contributions. |

| Implemented | **F12 — Ratings, likes or helpful votes** | `data-like` card action increments the in-memory helpful count in `app.js`. | Select **Helpful** on a project and confirm its displayed vote total increases. |

| Implemented | **F13 — About and Contact pages** | `about.html`, `contact.html` and validated `#contact-form` handler in `app.js`. | Open About and Contact; submit an invalid contact form, then a valid one and confirm the status message. |

| Implemented | **F14 — Before-and-after image comparison** | Range input and `.comparison-before` width handler in `index.html` and `app.js`. | Move the slider from one end to the other and confirm the before image reveal changes. |

| Implemented | **F15 — Cost and materials breakdown** | Selected project cost, time and material list are rendered in `app.js`. | Open projects with different material lists; confirm each detail page shows its estimate and itemised materials. |

| Implemented | **F16 — Bookmark or save a project** | `data-save` action toggles the in-memory `saved` state and button label in `app.js`. | Select Save, then Saved; confirm the label toggles. Reload and confirm this demo does not persist. |

| Implemented | **F17 — Ask a question and receive answers** | Seeded question and answer form in `index.html`; answer append handler in `app.js`. | Submit an answer shorter than 10 characters, then a valid answer; confirm only the valid answer appears in the discussion. |

| Implemented | **F19 — Accessibility and safety guidance** | Dedicated safety guidance section `#guidance` in `index.html`. | Use the Safety navigation link; confirm the page explains when gas, electrical or structural work needs a qualified professional. |

| Implemented | **F21 — Personalised recommendations** | Preference form and rule-based recommendation mapping in `app.js`. | Select each interest and update ideas; confirm the recommendation text changes for the chosen preference. |

### Features not claimed

- **F11** is not counted separately from F17: the current implementation is one seeded question with an answer interaction, not an independent comments feature.
- **F18** product/tradesperson recommendations are not present in my current code.
- **F20** reporting is not present, despite it being listed in my previous README.
- **F22** AI-supported search/tagging is not present.
- No feature is claimed as a working server, database, authentication system, persistent account or permanent save.

## Post-MVP work

No distinct Post-MVP enhancement is counted as completed in this version. The prototype already includes F04 discovery controls, F17 question answering and F21 preference-based recommendations; those same capabilities are not double-counted as PM5, PM6 or PM8.

Possible next enhancements, subject to implementation and testing, are:

| Candidate | Proposed acceptance criteria |
| --- | --- |
| PM2 — Saved-project collections | Users can create/rename collections, move saved projects between them and retain the collection state for the documented storage scope. |
| PM4 — Cost calculator | Users can change item quantities or prices and see a recalculated total with input validation. |
| PM9 — Optional local back end | At least one current interaction sends data to a locally run API/database and reads the saved result back; README includes start-up and test instructions. |

NOTE;
These are only plans and do not contribute to the current completed feature count for my website.

## Testing evidence

The table in the MVP checklist is the reproducible test plan for the implemented interactions. During this README update, the JavaScript syntax check `node --check app.js` completed successfully. I also inspected the source selectors and handlers against the listed features. This does not verify browser rendering or successful user interaction. i have made a ggogle docs file showing all the relevant testing evidence -https://docs.google.com/document/d/1-nETo1CFy3WiqrIbNAHIEZmErE602L_COKn7tmYGUZw/edit?usp=sharing




## User journey
I have also made a flowchart describing the user experience using Figma ; link is below
https://www.figma.com/board/OPzKRxRh5c0g9Bq2ARjzky/HomeHub-Project-Discovery-Flow?node-id=0-1&t=EkhT8eulrtbQaZDE-1

This journey moves from the users inspiration to project evaluation, while keeping community help and safety guidance available. It is a planned interaction map; .

## Comparable platforms

These comparisons describe design patterns that inspired my prototype; they are not claims of feature sameness.

| Platform | Useful pattern | Gap or design response in HomeHub |

| [Houzz](https://www.houzz.co.uk/) | Visual inspiration and browsing home ideas. | HomeHub foregrounds estimated cost, time and difficulty for people comparing manageable projects. |

| [Checkatrade](https://www.checkatrade.com/blog/) | Clear distinction between advice and professional trades. | HomeHub's safety section directs gas, fixed electrical and structural tasks to qualified professionals. |

| [B&Q Ideas & Advice](https://www.diy.com/ideas-advice) | Task-focused DIY guidance. | HomeHub pairs project cards with a lightweight neighbour discussion and contribution flow. |


## Technology choices and future architecture

### Front end

This prototype uses **HTML, CSS and JavaScript**. Semantic HTML heps define the pages structures, forms and native controls; CSS Grid, Flexbox and a media query help to support responsive layouts; JavaScript helps with implementation of searching, sorting, validation and session-only interactions. I kept the prototype dependency-free making it easy to open and inspect. The trade-off is that the shared markup and state are implemented manually, which will become harder to maintain as the application grows. A component framework such as React could improve reuse and state organisation later, but would add a build toolchain, so I decided it was not needed for this assessment's small mock-data prototype.

### Proposed back end for Assessment 2

I propose **Node.js with Express and PostgreSQL**, exposed to the front end through a documented JSON REST API. Node/Express keeps the API in JavaScript, matching the prototype language and making request/response logic approachable; the trade-off is that input validation, authentication and database access must be deliberately added. PostgreSQL is a relational database suited to linked users, projects, materials, comments, votes, moderation reports and saved collections. It provides constraints and transactions, but requires schema design, migrations, backups and a hosted database service. SQLite would be simpler for a single-user local demo, but it is also a weaker fit for a multi-user community service.

My proposed planned integration steps would be;
1. To define relational tables and migrations for users, projects, materials, comments, votes, reports and saved items.
2. Adding Express routes such as `GET /api/projects`, `GET /api/projects/:id`, `POST /api/tips` and `POST /api/projects/:id/saves`.
3. Validate and normalise all input on the server; use parameterised SQL queries and return clear error responses.
4. Replace mock-data reads and local form handlers with `fetch()` calls to the API, then show loading, success and error messages.
5. Add password hashing and secure session handling before enabling real accounts; apply authorisation checks, rate limits, moderation controls, HTTPS and privacy protections before deployment.

## Accessibility, safety and legal considerations

- Pages use semantic landmarks and headings; form controls have labels; visible focus styling and a skip link are present where provided; dynamic feedback uses live regions.
- The mobile menu and image controls are native buttons, and the before/after control is a labelled range input. Confirm these with keyboard-only checks and an assistive technology review before submission.
- The dedicated safety guidance separates ordinary household projects from gas, fixed electrical and structural work that needs a qualified professional.
- The login, registration, voting, saving, answers and tips are demonstrations. Do not enter real credentials or personal information; nothing is securely authenticated or permanently stored.
- The prototype uses third-party remote images. Check their source and licence, provide appropriate credits, and keep evidence of any required attribution. Remote images may fail when offline or change at their source.
- A production community service would need moderation and reporting, privacy notices and data minimisation, secure account handling, and controls for harmful or unsafe advice.

## Project plan and reflection
for my project plan and reflection, I made a gantt chart using ggogle sheet. the link is below;
https://docs.google.com/spreadsheets/d/1BNwUXXMy-3KdLQb7qVDjRXCGhaGmZY8FaxvBRpEitCg/edit?usp=sharing

### Reflection and current challenges

The implementation connects discovery, project detail, community and safety content instead of presenting isolated pages. Keeping the feature set front-end only made it possible to demonstrate meaningful interactions without introducing a server that the brief does not require. The main technical limitation is that user actions exist only in browser memory, so they disappear on reload and cannot support a real community.

## Risks and mitigations

| Risk | Impact | Mitigation in the prototype or proposed service |

| Unsafe or incomplete DIY advice | A reader could attempt work beyond their ability. | Dedicated safety guidance calls out gas, electrical and structural work for qualified professionals; a real service needs moderation and escalation. |

| Misleading or harmful community posts | Users may rely on inaccurate advice or unverified endorsements. | The prototype uses clearly labelled mock content and does not claim reporting is implemented. A real service should add report queues, moderation roles and response rules before launch. |

| Personal data or credentials exposed | A real account service could expose users to account compromise or privacy harm. | The prototype has no real authentication and should use no real personal data. A future service needs password hashing, secure sessions, access controls, data minimisation and HTTPS. |

| Remote image unavailable or attribution incomplete | The page may lose visual content, or image use may not meet submission credit requirements. | Keep a source/credit record for each image, check licence terms and provide suitable attribution; consider locally managed assets for a production service. |


## References and image credits

1. B&Q. (n.d.). *Ideas & advice*. https://www.diy.com/ideas-advice
2. Checkatrade. (n.d.). *Advice centre*. https://www.checkatrade.com/blog/
3. Express.js. (n.d.). *Security best practices for production*. https://expressjs.com/en/advanced/best-practice-security/
4. Information Commissioner's Office. (n.d.). *Data protection by design and by default*. https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/guide-to-accountability-and-governance/data-protection-by-design-and-by-default/
5. MDN Web Docs. (n.d.). *CSS media queries*. https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries
6. MDN Web Docs. (n.d.). *Client-side form validation*. https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation
7. MDN Web Docs. (n.d.). *HTML: A good basis for accessibility*. https://developer.mozilla.org/en-US/docs/Learn/Accessibility/HTML
8. Open Worldwide Application Security Project. (2021). *OWASP Top 10*. https://owasp.org/www-project-top-ten/
9. PostgreSQL Global Development Group. (n.d.). *PostgreSQL documentation*. https://www.postgresql.org/docs/
10. W3C. (2024). *Web Content Accessibility Guidelines (WCAG) 2.2*. https://www.w3.org/TR/WCAG22/
11. Houzz. (n.d.). *Home design ideas and inspiration*. https://www.houzz.co.uk/
13. OpenAI. (n.d.). *ChatGPT*. https://chatgpt.com/ (Generative AI tool used during development and README revision; see the declaration below.)

## Image credits

*Google and ping images*
1. Before and After sliper pic
      https://img.boredpanda.com/unsafe/rs:fit:750:0/q:70/aHR0cHM6Ly9zdGF0aWMuYm9yZWRwYW5kYS5jb20vYmxvZy93cC1jb250ZW50L3VwbG9hZHMvMjAxOC8wNy9Sb29tLU1ha2VvdmVyLUJlZm9yZS1BZnRlci1QaWNzLTI2OC01YjRmMzM0M2JiNWFlX183MDAuanBn.webp
2.  under stairs storage 
      https://i.pinimg.com/736x/27/85/c6/2785c633be762495bdf346a2fd276704.jpg
3. Draughty front door 
      https://cimg2.ibsrv.net/gimg/www.doityourselft.com-vbulletin/2000x1504/20230306_084033_4503ce97e55f0ab20ca49c33e568ff6817440ba7.jpg
4. leaky windows
      https://cdnimg.co/2cc13dec-bac6-4c8a-8b1c-c3d8875ce757/d37ce3cd-9ef0-4f1c-b0f2-06baf258a69f/how-to-seal-windows-window-sealing.jpg
5. Calmer hallway
      https://i.pinimg.com/736x/b8/60/b5/b860b503964ca2d764da5ca9995fc9ec.jpg
6. compact herb garden 
      https://mydesiredhome.com/wp-content/uploads/2019/07/small-diy-herb-gardens9.jpg
7. floating bookshelf
      https://simplyorganized.me/wp-content/uploads/2014/07/IMG_8830-682x1024.jpg
8. entrance rail
      https://southernstairs.com.au/wp-content/uploads/2020/08/BEFOREAFTER-1@2x-1-1170x680.jpg
9. cabinet handles
      https://cdn.opplehouse.com/wp-content/uploads/2025/05/E-3_Replace_Old_Cabinet_Handles.png
10. bathroom storage 
      https://i.pinimg.com/736x/e3/c8/13/e3c8132cb12aaf02062892cd34c8dfb8.jpg
11. energy saving
      https://static.wixstatic.com/media/11062b_f47df3ed019a4bcfbcbb02fe81ef416b~mv2.jpeg/v1/fill/w_1000,h_667,al_c,q_85,usm_0.66_1.00_0.01/11062b_f47df3ed019a4bcfbcbb02fe81ef416b~mv2.jpeg
12. window planter
      https://www.cheercrank.com/wp-content/uploads/2021/07/8-6.jpg
13. cleaning patio slabs
      https://cdn.mos.cms.futurecdn.net/hmcavDF8bDjwUt5eyctGT8.jpg
14. feature wall
      https://i.pinimg.com/originals/d0/9b/76/d09b76385bbf5d39d8d690a9222bd778.jpg
15. Unsplash image 1
     (https://images.unsplash.com/photo-1416879595882-3373a0480b5b) 
16. Unsplash image 2
     (https://images.unsplash.com/photo-1505693416388-ac5ce068fe85)
17. Unsplash image 3
     (https://images.unsplash.com/photo-1556912172-45b7abe8b7e1)


## Generative AI declaration

I used ChatGPT (OpenAI) to guide me during the development of this project and to help review and reformat my HTML, CSS and JavaScript and also to add explanatory code comments to make my code easier to manage and understand, I also used it to inspect the assessment brief and PRD so it could help me with the revision of this README. The tool generated some code comments and documentation text. I reviewed the changes, and remain completely responsible for my submitted work.