# Tag Manager on capitollawpartners.com

For whoever manages marketing tags. The site is custom-built (no WordPress, no plugin screen), but Tag Manager
works on it the way it does on any site: you add, change and publish tags in Tag Manager, and no developer or
site deploy is needed.

Container: `GTM-MXMW5HZZ`, loaded on every page in all five languages.

## What the site gives you

### Page details, on every page

Available from the first event, as Data Layer Variables.

| Data layer key      | Example                  | Meaning                                        |
| ------------------- | ------------------------ | ---------------------------------------------- |
| `page_language`     | `en` `tr` `es` `pt` `fr` | Language of the page                           |
| `page_type`         | `service`                | Kind of page, see the list below               |
| `content_group`     | `services`               | Section of the site                            |
| `practice_area`     | `immigration-law`        | Only on practice area pages                    |
| `service`           | `family-reunification`   | Only on service pages                          |
| `article_category`  | `Immigration Law`        | Only on blog posts, in the post's own language |
| `article_published` | `2026-10-02`             | Only on blog posts                             |

`page_type` values: `home`, `practice_area`, `service`, `blog_post`, `blog_listing`, `event`, `event_listing`,
`location`, `location_index`, `attorney_profile`, `team`, `contact`, `schedule`, `evaluations`, `confirmation`,
`about`, `legal`, `page`.

### Events the site sends

Every event below is already in the data layer, ready for a Custom Event trigger. The clean container file
has a GA4 tag for each one. `click_location` says where the click happened: `header`, `footer`,
`announcement_bar`, `chat_button`, `sidebar` or `page_content`.

**Leads: someone reached out or took a step toward hiring the firm**

| Event                            | When                                                                     | Extra keys                           |
| -------------------------------- | ------------------------------------------------------------------------ | ------------------------------------ |
| `contact_form_submitted`         | The server accepted a contact form. Sent once, on the confirmation page. | `lead_id`, `form_page`               |
| `phone_call_click`               | Any phone number link                                                    | `phone_number`, `click_location`     |
| `whatsapp_click`                 | Any WhatsApp chat link (chat bubble, team pages, contact page)           | `click_location`                     |
| `email_click`                    | Any firm email address                                                   | `email_address`, `click_location`    |
| `appointment_booking_click`      | A Google Calendar booking page opened                                    | `booking_calendar`, `click_location` |
| `evaluation_questionnaire_click` | A visa questionnaire (Google Form) opened from the Free Evaluation page  | `questionnaire`, `click_location`    |

`booking_calendar`: `cagatay`, `sena`, `firm_general`. `questionnaire`: `eb1`, `eb2`, `o1`, `e1_e2`.
What happens after a visitor leaves for Google Calendar or Google Forms cannot be seen from this site: these
two events count the intent, not the booking.

**Engagement: how visitors move toward a lead**

| Event                  | When                                                              | Extra keys                                           |
| ---------------------- | ----------------------------------------------------------------- | ---------------------------------------------------- |
| `contact_form_started` | First click or tab into a contact form field, once per page       | `form_page`                                          |
| `contact_form_error`   | The form was not sent                                             | `error_type`: `invalid_input`, `not_sent`, `network` |
| `cta_click`            | A button or link to the Contact, Schedule or Free Evaluation page | `cta_destination`, `cta_text`, `click_location`      |
| `map_directions_click` | A Google Maps link for an office                                  | `click_location`                                     |
| `google_reviews_click` | "Read more testimonials"                                          | `click_location`                                     |
| `social_profile_click` | The firm's Facebook, Instagram or LinkedIn                        | `social_network`, `click_location`                   |
| `site_search`          | Site search, once the visitor stops typing for 1.5 seconds        | `search_term`, `search_results`                      |
| `language_switch`      | A language picked in the header menu                              | `language_from`, `language_to`                       |
| `content_share`        | A share button on a blog post or event                            | `share_method`                                       |

`cta_destination`: `contact`, `schedule`, `evaluations`.

`lead_id` is the same id the CRM stores for that lead, so a lead in a report can be matched to a lead in the CRM.
It contains nothing personal.

Suggested GA4 key events: `contact_form_submitted`, `phone_call_click`, `whatsapp_click`,
`appointment_booking_click`, `evaluation_questionnaire_click`. Mark them once the first hits arrive (Admin,
Events).

### What works without the site's help

- Page View triggers: every page is a full page load.
- Link Click, Scroll Depth, Element Visibility, Timer and YouTube triggers.
- Preview mode (Tag Assistant), on the live site and on Netlify preview links.
- GA4 enhanced measurement (scrolls, outbound clicks, file downloads). Turn off its "site search" and "form
  interactions" options: the site sends better versions of both.

### What does not work the usual way

- The built-in Form Submission trigger. The form is sent by script, so use `contact_form_submitted`.

### Need a new event?

Ask the developer to add it to `src/components/common/TrackingEvents.astro` (one line per link type), or build it
in Tag Manager with a Link Click trigger. Either way, name it in the same style: lowercase, words joined by `_`,
thing first and action last (`brochure_download`, not `Download1`).

## Rules

1. GA4 runs from inside the container. The site does not load it. If the GA4 Google tag is removed or paused,
   GA4 stops collecting.
2. Do not add a Meta Pixel tag. The Meta Pixel is built into the site and is paired with a server-side event;
   a second pixel would count everything twice.
3. Google Ads conversions come from the four Google Ads conversion tags in the container (contact form, phone
   click, WhatsApp click, appointment booking). Do not also import the same GA4 key events into Google Ads, or
   every conversion is counted twice.
4. No personal data in tags. Names, emails and phone numbers of leads are never placed in the data layer.
5. There is no cookie banner. If one is needed, a consent tool from the Tag Manager template gallery can be
   added in the container; tell the developer, because the Meta Pixel sits outside the container.

## The clean container file

`GTM-MXMW5HZZ-clean-container.json` replaces the container's old contents with a setup that matches this site.

1. Tag Manager, Admin, Import Container.
2. Choose the file, a new workspace, and Overwrite.
3. Review the list of changes, then Preview on the site.
4. Submit and Publish.

It contains, in folders: the GA4 Google tag (`G-7YV9JCGHPY`) carrying the page details; one GA4 event tag per
site event, each with a note saying when it fires; a variable for every key above; and a Conversion Linker
with four Google Ads conversion tags (`AW-16834458308`) carried over from the old setup.

To see the extra keys in GA4 reports, register each once in GA4: Admin, Custom definitions, event scope.

## What the old container held (version 15)

Kept in Tag Manager's version history. It was built for an earlier site and sent data to a different GA4
property (`G-2EFKTLLSHB`).

| Old tag                                                                        | Old trigger                             | In the clean file                    |
| ------------------------------------------------------------------------------ | --------------------------------------- | ------------------------------------ |
| GA4 Google tag `G-2EFKTLLSHB`                                                  | every page                              | replaced by `G-7YV9JCGHPY`           |
| GA4 `contact_us`                                                               | every page load (looks like a mistake)  | dropped                              |
| Ads conversion `GUCDCMr_2N8aEMTlpds-` + GA4 `generate_lead`                    | WordPress form button, or `form_submit` | kept, on `contact_form_submitted`    |
| Ads conversion `XIb3CL6L598aEMTlpds-`                                          | link to `tel:+12024402272`              | kept, on `phone_call_click`          |
| Ads conversion `3j__CLfk2d8aEMTlpds-`                                          | link to `wa.me/12024402272`             | kept, on `whatsapp_click`            |
| Ads conversion `WqDUCKGS2d8aEMTlpds-` + GA4 `schedule_appointment`             | link to `calendar.app.google`           | kept, on `appointment_booking_click` |
| Ads remarketing, Conversion Linker with 118 Netlify test domains (all our own) | every page                              | linker kept, remarketing dropped     |
| Microsoft Clarity, project `q6nqnf0bu3`                                        | every page                              | dropped                              |

## For developers

- Container id: `analytics.vendors.googleTagManager.id` in `src/config.yaml`. Set it to `null` and the site
  goes back to loading GA4 directly with gtag.js.
- Page details: `src/utils/analytics/pageContext.ts`. Loader: `src/components/common/GoogleTagManager.astro`.
- Events: call `window.clpTrack(name, params)`; it is defined in `src/components/common/Analytics.astro` and
  used in `src/components/common/TrackingEvents.astro`.
- Lead flow: `Form.astro` writes `clp_lead_sent` to sessionStorage after `/api/contact` succeeds;
  `TrackingEvents.astro` reads it on the confirmation page and sends `contact_form_submitted`.
- Clicks are classified by the link's destination, so links inside Markdown content are covered. Mark a
  region with `data-track-location="name"` to name it in `click_location`.
- Site search: `global-search.ts` dispatches `clp:search`; `TrackingEvents.astro` debounces it.
- The import file is generated; regenerate it rather than editing by hand when events change.
