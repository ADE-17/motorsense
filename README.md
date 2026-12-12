# MotorSense website

A static startup website with a concise homepage and a separate technology page. Plain HTML, CSS, and JavaScript; no build step, analytics, or runtime dependencies.

## Review locally

Open `index.html` in a browser, or serve this folder:

```sh
cd /home/adipa/motorsense/website
/usr/bin/python3 -m http.server 8000
```

Visit http://localhost:8000. Forward port 8000 if working on a remote machine. The email copy button selects the address when clipboard access is unavailable.

## GitHub Pages

Repository: https://github.com/ADE-17/motorsense

In **Settings → Pages**, choose **Deploy from a branch → main → / (root)**. All asset and page links are relative, including the link to `how-it-works.html`, so repository subdirectory hosting is supported. No custom domain or build process is needed.

## Content and editing

- `index.html`: motor-symptom overview, Mikrolegat acknowledgment, qualitative Hauser diary visualization, one solution overview, founder profiles, and contact.
- `how-it-works.html`: proposed patch placements, recorded signals, motor-symptom research targets, system workflow, diary context, and development stage.
- `styles.css`: shared warm palette, responsive layouts, and restrained transitions.
- `script.js`: mobile navigation, optional product-animation controls, email copying, and section reveals. Founder profiles use native `details` elements and work without JavaScript.
- `ASSET_NOTES.md`: illustration provenance and prompts; source of founder portraits.

The body placement illustration is static. Patches are rendered directly on the figure; there are no sensing selectors or clickable body locations. The diary visualization is a simplified illustration of the reporting task, not patient data or a depiction of measured MotorSense performance.

## Source material

Founder names, roles, qualifications, portraits, proposed patch locations, and development context come from the supplied `PITCH MotorSense.pdf`, particularly pages 3–7. The full pitch deck is not published with the website. Employment experience is described as founder background, not as a MotorSense partnership or endorsement.

The founder confirmed receipt of a Mikrolegat grant. The acknowledgment links to the [official programme](https://mikrolegat.ffefonden.dk/english/); it does not invent an award amount or date or imply clinical validation.

Research links on the detail page provide context for diary reporting, wearable tremor monitoring, and the DAPHNET dataset. Product capabilities are described as development aims. Battery life, waterproofing, clinical accuracy, regulatory status, and named institutional partnerships are not asserted as established facts.

## Contact and accessibility

Contact links open an email draft to `contact.motorsense@gmail.com`; there is no form backend or mailing-list database. The copy button reads the displayed email address, so changing the email link and text updates both behaviors.

Semantic landmarks, visible keyboard focus, a skip link, native founder disclosures, an accessible scrollable signal table, a mobile menu, and a product-animation pause control support navigation. Reduced-motion preferences disable reveals and transitions and show a static product image. Content, founder backgrounds, and email links remain accessible without JavaScript.
