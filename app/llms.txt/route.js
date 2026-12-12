import { onTapContent } from "../../data/onTap";
import { merchContent } from "../../data/merch";
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION, CONTACT, INSTAGRAM_URL } from "../../lib/site";

export const dynamic = "force-static";

export function GET() {
  const onTap = onTapContent
    .map((item) => {
      const extras = [
        item.styleLabel,
        item.featuredPour,
        typeof item.abv === "number" ? `${item.abv}% ABV` : null,
      ]
        .filter(Boolean)
        .join(", ");
      return `- ${item.title.trim()} (${item.subTitle.toLowerCase()}${
        extras ? ` · ${extras}` : ""
      }): ${SITE_URL}/#on-tap-${item.anchor}`;
    })
    .join("\n");
  const merch = merchContent.map((item) => `- ${item.title}`).join("\n");

  const body = `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

## Visit
- Address: ${CONTACT.street}, ${CONTACT.locality}, ${CONTACT.region} ${CONTACT.postalCode}
- Phone: ${CONTACT.phoneDisplay}
- Email: ${CONTACT.email}
- Map: https://maps.app.goo.gl/acGSwyNgh3hjCNzP7
- Instagram: @localstaproom (${INSTAGRAM_URL})

## Pages and sections
- Home: ${SITE_URL}/
- Our Story: ${SITE_URL}/#our-story
- On Tap: ${SITE_URL}/#on-tap
- Merch: ${SITE_URL}/#merch

## On Tap
${onTap}

## Merch (sold in the taproom)
${merch}

## Notes for agents
- Merch is sold only in the taproom, not online.
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
