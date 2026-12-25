// Made by `npm run cms:extract` (scripts/cms/extract.mjs) from the website's code: do not edit by hand.
// Each document is one page of the website; its sections and fields follow the page from top to bottom.
export const V4_DOCS = [
 {
  "id": "site",
  "title": "Whole site: menu, header, footer, pop-up",
  "fields": [
   {
    "name": "colours",
    "title": "Colours and background",
    "type": "object",
    "fields": [
     {
      "name": "brand",
      "title": "Brand colours (light and dark mode)",
      "type": "object",
      "fields": [
       {
        "name": "teal",
        "title": "Teal (main brand colour)",
        "type": "colour",
        "original": "#2b9d8f"
       },
       {
        "name": "tealDark",
        "title": "Dark teal (links, highlights)",
        "type": "colour",
        "original": "#207d72"
       },
       {
        "name": "coral",
        "title": "Coral",
        "type": "colour",
        "original": "#e76f51"
       },
       {
        "name": "lime",
        "title": "Lime",
        "type": "colour",
        "original": "#a7c957"
       },
       {
        "name": "pink",
        "title": "Pink",
        "type": "colour",
        "original": "#f28482"
       },
       {
        "name": "navy",
        "title": "Navy",
        "type": "colour",
        "original": "#1d3658"
       }
      ]
     },
     {
      "name": "lightMode",
      "title": "Light mode",
      "type": "object",
      "fields": [
       {
        "name": "background",
        "title": "Page background",
        "type": "colour",
        "original": "#fffcf6"
       },
       {
        "name": "cards",
        "title": "Cards and boxes",
        "type": "colour",
        "original": "#ffffff"
       },
       {
        "name": "text",
        "title": "Text",
        "type": "colour",
        "original": "#1d3658"
       },
       {
        "name": "textSoft",
        "title": "Softer text",
        "type": "colour",
        "original": "#55657a"
       },
       {
        "name": "lines",
        "title": "Lines and borders",
        "type": "colour",
        "original": "#e6e3da"
       },
       {
        "name": "buttons",
        "title": "Buttons",
        "type": "colour",
        "original": "#1d3658"
       },
       {
        "name": "footerBackground",
        "title": "Footer background",
        "type": "colour",
        "original": "#fffcf6"
       }
      ]
     },
     {
      "name": "darkMode",
      "title": "Dark mode",
      "type": "object",
      "fields": [
       {
        "name": "darkBackground",
        "title": "Page background",
        "type": "colour",
        "original": "#14243a"
       },
       {
        "name": "darkCards",
        "title": "Cards and boxes",
        "type": "colour",
        "original": "#1a2e48"
       },
       {
        "name": "darkText",
        "title": "Text",
        "type": "colour",
        "original": "#fffcf6"
       },
       {
        "name": "darkTextSoft",
        "title": "Softer text",
        "type": "colour",
        "original": "#b3c0d0"
       },
       {
        "name": "darkLines",
        "title": "Lines and borders",
        "type": "colour",
        "original": "#2b4363"
       }
      ]
     }
    ]
   },
   {
    "name": "menu",
    "title": "Menu",
    "type": "object",
    "fields": [
     {
      "name": "home",
      "title": "Home",
      "type": "string"
     },
     {
      "name": "whoWeAre",
      "title": "Who we are",
      "type": "string"
     },
     {
      "name": "whoWeAreAbout",
      "title": "Who we are → About NZII",
      "type": "string"
     },
     {
      "name": "whoWeAreTeam",
      "title": "Who we are → NZII team",
      "type": "string"
     },
     {
      "name": "whoWeAreCollaborators",
      "title": "Who we are → Collaborators",
      "type": "string"
     },
     {
      "name": "whoWeAreFunders",
      "title": "Who we are → Funders",
      "type": "string"
     },
     {
      "name": "research",
      "title": "Research",
      "type": "string"
     },
     {
      "name": "researchResearch",
      "title": "Research → Research",
      "type": "string"
     },
     {
      "name": "researchPublications",
      "title": "Research → Publications",
      "type": "string"
     },
     {
      "name": "researchInsights",
      "title": "Research → Insights",
      "type": "string"
     },
     {
      "name": "news",
      "title": "News & Events",
      "type": "string"
     },
     {
      "name": "newsNews",
      "title": "News & Events → News & Events",
      "type": "string"
     },
     {
      "name": "newsGallery",
      "title": "News & Events → Gallery",
      "type": "string"
     },
     {
      "name": "collaborate",
      "title": "Collaborate",
      "type": "string"
     },
     {
      "name": "contact",
      "title": "Contact",
      "type": "string"
     }
    ]
   },
   {
    "name": "header",
    "title": "Header (logos)",
    "type": "object",
    "fields": [
     {
      "name": "skipLink",
      "title": "Skip link",
      "type": "string"
     },
     {
      "name": "logo",
      "title": "Logo",
      "type": "image"
     },
     {
      "name": "logoDark",
      "title": "Logo (dark mode)",
      "type": "image"
     },
     {
      "name": "dark",
      "title": "Dark",
      "type": "string"
     },
     {
      "name": "light",
      "title": "Light",
      "type": "string"
     }
    ]
   },
   {
    "name": "footer",
    "title": "Footer",
    "type": "object",
    "fields": [
     {
      "name": "about",
      "title": "About text",
      "type": "text"
     },
     {
      "name": "button",
      "title": "Button",
      "type": "string"
     },
     {
      "name": "linkWhoWeAre",
      "title": "Link: Who we are",
      "type": "string"
     },
     {
      "name": "linkResearch",
      "title": "Link: Research",
      "type": "string"
     },
     {
      "name": "linkPublications",
      "title": "Link: Publications",
      "type": "string"
     },
     {
      "name": "linkInsights",
      "title": "Link: Insights",
      "type": "string"
     },
     {
      "name": "linkNews",
      "title": "Link: News & Events",
      "type": "string"
     },
     {
      "name": "linkCollaborate",
      "title": "Link: Collaborate",
      "type": "string"
     },
     {
      "name": "linkContact",
      "title": "Link: Contact",
      "type": "string"
     },
     {
      "name": "sppLink",
      "title": "School of Public Policy web address",
      "type": "string",
      "description": "A web address, or a page of this site such as /news-events"
     },
     {
      "name": "spp",
      "title": "School of Public Policy link text",
      "type": "string"
     },
     {
      "name": "bottomLeft",
      "title": "Bottom line, left",
      "type": "string"
     },
     {
      "name": "bottomRight",
      "title": "Bottom line, right",
      "type": "string"
     }
    ]
   },
   {
    "name": "highlights",
    "title": "Strip under the page title (upcoming event and open calls)",
    "type": "object",
    "fields": [
     {
      "name": "upcomingLabel",
      "title": "Upcoming label",
      "type": "string"
     },
     {
      "name": "openCallsLabel",
      "title": "Open calls label",
      "type": "string"
     },
     {
      "name": "openCallsTitle",
      "title": "Open calls title",
      "type": "string"
     },
     {
      "name": "openCallsText",
      "title": "Open calls text",
      "type": "string"
     }
    ]
   },
   {
    "name": "upcoming",
    "title": "Upcoming event",
    "type": "object",
    "fields": [
     {
      "name": "newsItemId",
      "title": "Its news item (link name)",
      "type": "string"
     },
     {
      "name": "link",
      "title": "Link (its news item)",
      "type": "string",
      "description": "A web address, or a page of this site such as /news-events"
     },
     {
      "name": "name",
      "title": "Name",
      "type": "string"
     },
     {
      "name": "title",
      "title": "Title",
      "type": "string"
     },
     {
      "name": "subtitle",
      "title": "Subtitle",
      "type": "string"
     },
     {
      "name": "when",
      "title": "When",
      "type": "string"
     },
     {
      "name": "where",
      "title": "Where",
      "type": "string"
     },
     {
      "name": "status",
      "title": "Status line (e.g. Applications closed …)",
      "type": "string"
     },
     {
      "name": "flyerDescription",
      "title": "Description of the flyer",
      "type": "text"
     },
     {
      "name": "flyer",
      "title": "Flyer (picture)",
      "type": "image"
     },
     {
      "name": "flyerPdf",
      "title": "Flyer (PDF)",
      "type": "file"
     },
     {
      "name": "showUntil",
      "title": "Show until (YYYY-MM-DD)",
      "type": "string"
     }
    ]
   },
   {
    "name": "popup",
    "title": "Open calls pop-up (Home page)",
    "type": "object",
    "fields": [
     {
      "name": "flyerWord",
      "title": "The word “flyer”",
      "type": "string"
     },
     {
      "name": "downloadFlyer",
      "title": "Download flyer",
      "type": "string"
     },
     {
      "name": "close",
      "title": "Close",
      "type": "string"
     },
     {
      "name": "closingSoon",
      "title": "Closing soon",
      "type": "string"
     },
     {
      "name": "live",
      "title": "Live",
      "type": "string"
     },
     {
      "name": "openCalls",
      "title": "Open calls",
      "type": "string"
     },
     {
      "name": "pillSee",
      "title": "Small button: See",
      "type": "string"
     },
     {
      "name": "pillCollaborate",
      "title": "Small button: Collaborate",
      "type": "string"
     },
     {
      "name": "title",
      "title": "Title",
      "type": "string"
     },
     {
      "name": "textBefore",
      "title": "Text before the link",
      "type": "string"
     },
     {
      "name": "textLink",
      "title": "Link text",
      "type": "string"
     },
     {
      "name": "textAfter",
      "title": "Text after the link",
      "type": "string"
     },
     {
      "name": "and",
      "title": "The word “and”",
      "type": "string"
     },
     {
      "name": "more",
      "title": "The word “more”",
      "type": "string"
     },
     {
      "name": "lastDate",
      "title": "Last date",
      "type": "string"
     },
     {
      "name": "today",
      "title": "Today",
      "type": "string"
     },
     {
      "name": "dayLeft",
      "title": "Day left",
      "type": "string"
     },
     {
      "name": "daysLeft",
      "title": "Days left",
      "type": "string"
     },
     {
      "name": "lastDateTbc",
      "title": "When there is no last date yet",
      "type": "string"
     },
     {
      "name": "button",
      "title": "Button",
      "type": "string"
     },
     {
      "name": "viewFlyer",
      "title": "View flyer",
      "type": "string"
     },
     {
      "name": "readMore",
      "title": "Read more",
      "type": "string"
     }
    ]
   },
   {
    "name": "search",
    "title": "Site search",
    "type": "object",
    "fields": [
     {
      "name": "pages",
      "title": "Pages the search finds",
      "type": "array",
      "of": {
       "type": "object",
       "name": "v4_site_search_pages",
       "fields": [
        {
         "name": "title",
         "title": "Title",
         "type": "string"
        },
        {
         "name": "text",
         "title": "Text",
         "type": "text"
        },
        {
         "name": "to",
         "title": "Page address",
         "type": "string"
        },
        {
         "name": "ext",
         "title": "Opens in a new tab",
         "type": "boolean"
        }
       ]
      }
     },
     {
      "name": "placeholder",
      "title": "Placeholder",
      "type": "string"
     },
     {
      "name": "close",
      "title": "Close button",
      "type": "string"
     },
     {
      "name": "try",
      "title": "Try",
      "type": "string"
     },
     {
      "name": "suggestions",
      "title": "Suggestions under the search box",
      "type": "array",
      "of": {
       "type": "string"
      }
     },
     {
      "name": "nothingFound",
      "title": "Nothing found",
      "type": "string"
     },
     {
      "name": "nothingFoundTip",
      "title": "Nothing found: tip",
      "type": "string"
     },
     {
      "name": "result",
      "title": "Result",
      "type": "string"
     },
     {
      "name": "results",
      "title": "Results",
      "type": "string"
     },
     {
      "name": "keys",
      "title": "Keyboard hint",
      "type": "string"
     }
    ]
   }
  ]
 },
 {
  "id": "home",
  "title": "Home",
  "fields": [
   {
    "name": "page",
    "title": "Browser tab",
    "type": "object",
    "fields": [
     {
      "name": "browserTitle",
      "title": "Title in the browser tab",
      "type": "string"
     }
    ]
   },
   {
    "name": "hero",
    "title": "Top of the page",
    "type": "object",
    "fields": [
     {
      "name": "line1",
      "title": "Title, line 1",
      "type": "string"
     },
     {
      "name": "line2",
      "title": "Title, line 2",
      "type": "string"
     },
     {
      "name": "line3",
      "title": "Title, line 3 (teal)",
      "type": "string"
     },
     {
      "name": "subtitle",
      "title": "Subtitle",
      "type": "string"
     },
     {
      "name": "text1",
      "title": "Text 1",
      "type": "text"
     },
     {
      "name": "text2",
      "title": "Text 2",
      "type": "text"
     },
     {
      "name": "button1",
      "title": "First button",
      "type": "string"
     },
     {
      "name": "button2",
      "title": "Second button",
      "type": "string"
     }
    ]
   },
   {
    "name": "globe",
    "title": "Globe (next to the title)",
    "type": "object",
    "fields": [
     {
      "name": "peopleLabel",
      "title": "Figure 1: label",
      "type": "string"
     },
     {
      "name": "billion",
      "title": "Figure 1: the word “billion”",
      "type": "string"
     },
     {
      "name": "peopleLine",
      "title": "Figure 1: line under (after the %)",
      "type": "string"
     },
     {
      "name": "emissionsLabel",
      "title": "Figure 2: label (before the year)",
      "type": "string"
     },
     {
      "name": "emissionsLine",
      "title": "Figure 2: line under (after the %)",
      "type": "string"
     },
     {
      "name": "perPersonLabel",
      "title": "Figure 3: label",
      "type": "string"
     },
     {
      "name": "tonnes",
      "title": "Figure 3: the word “tonnes”",
      "type": "string"
     },
     {
      "name": "worldAverage",
      "title": "Figure 3: line under (before the number)",
      "type": "string"
     },
     {
      "name": "commitmentLabel",
      "title": "Figure 4: label",
      "type": "string"
     },
     {
      "name": "netZeroBy",
      "title": "Figure 4: before the year",
      "type": "string"
     },
     {
      "name": "yearsFromNow",
      "title": "Figure 4: line under (after the number)",
      "type": "string"
     },
     {
      "name": "delhiTag",
      "title": "Label on IIT Delhi",
      "type": "string"
     },
     {
      "name": "sourceEmissions",
      "title": "Source line: “Emissions”",
      "type": "string"
     },
     {
      "name": "sourceEstimate",
      "title": "Source line: “estimate”",
      "type": "string"
     },
     {
      "name": "sourceFrom",
      "title": "Source line: “from”",
      "type": "string"
     },
     {
      "name": "sourcePopulation",
      "title": "Source line: “population from”",
      "type": "string"
     },
     {
      "name": "dragHint",
      "title": "Source line: last sentence",
      "type": "string"
     }
    ]
   },
   {
    "name": "why",
    "title": "Why NZII exists",
    "type": "object",
    "fields": [
     {
      "name": "label",
      "title": "Small label above",
      "type": "string"
     },
     {
      "name": "title",
      "title": "Title",
      "type": "string"
     },
     {
      "name": "titleTeal",
      "title": "Title (part in teal)",
      "type": "string"
     },
     {
      "name": "subtitle",
      "title": "Subheading",
      "type": "string"
     },
     {
      "name": "questions",
      "title": "Questions",
      "type": "array",
      "of": {
       "type": "string"
      }
     },
     {
      "name": "closing",
      "title": "Closing paragraph",
      "type": "text"
     },
     {
      "name": "photo",
      "title": "Photo",
      "type": "image"
     }
    ]
   },
   {
    "name": "qualities",
    "title": "A more complete picture (four cards)",
    "type": "object",
    "fields": [
     {
      "name": "title",
      "title": "Title",
      "type": "string"
     },
     {
      "name": "lead",
      "title": "Introduction",
      "type": "string"
     },
     {
      "name": "cards",
      "title": "Cards",
      "type": "array",
      "of": {
       "type": "object",
       "name": "v4_home_qualities_cards",
       "fields": [
        {
         "name": "title",
         "title": "Title",
         "type": "string"
        },
        {
         "name": "text",
         "title": "Text",
         "type": "text"
        },
        {
         "name": "image",
         "title": "Picture",
         "type": "image"
        }
       ]
      }
     }
    ]
   },
   {
    "name": "collaboration",
    "title": "Collaborative model (Led by India)",
    "type": "object",
    "fields": [
     {
      "name": "photo",
      "title": "Photo",
      "type": "image"
     },
     {
      "name": "label",
      "title": "Small label above",
      "type": "string"
     },
     {
      "name": "title",
      "title": "Title",
      "type": "string"
     },
     {
      "name": "titleTeal",
      "title": "Title (part in teal)",
      "type": "string"
     },
     {
      "name": "text",
      "title": "Text",
      "type": "text"
     },
     {
      "name": "ledByLabel",
      "title": "Led by: label",
      "type": "string"
     },
     {
      "name": "ledByLink",
      "title": "Led by: web address",
      "type": "string",
      "description": "A web address, or a page of this site such as /news-events"
     },
     {
      "name": "ledByLogo",
      "title": "Led by: logo",
      "type": "image"
     },
     {
      "name": "ledByName",
      "title": "Led by: name",
      "type": "string"
     },
     {
      "name": "corePartnersLabel",
      "title": "Core partners label",
      "type": "string"
     },
     {
      "name": "corePartners",
      "title": "Core partners (logos)",
      "type": "array",
      "of": {
       "type": "object",
       "name": "v4_home_collaboration_corePartners",
       "fields": [
        {
         "name": "name",
         "title": "Name",
         "type": "string"
        },
        {
         "name": "url",
         "title": "Link",
         "type": "string"
        },
        {
         "name": "image",
         "title": "Picture",
         "type": "image"
        }
       ]
      }
     },
     {
      "name": "button",
      "title": "Button",
      "type": "string"
     },
     {
      "name": "supportedByLabel",
      "title": "Supported by label",
      "type": "string"
     },
     {
      "name": "supporters",
      "title": "Supported by (logos)",
      "type": "array",
      "of": {
       "type": "object",
       "name": "v4_home_collaboration_supporters",
       "fields": [
        {
         "name": "name",
         "title": "Name",
         "type": "string"
        },
        {
         "name": "url",
         "title": "Link",
         "type": "string"
        },
        {
         "name": "image",
         "title": "Picture",
         "type": "image"
        }
       ]
      }
     }
    ]
   },
   {
    "name": "work",
    "title": "Explore our work",
    "type": "object",
    "fields": [
     {
      "name": "title",
      "title": "Title",
      "type": "string"
     },
     {
      "name": "titleTeal",
      "title": "Title (part in teal)",
      "type": "string"
     },
     {
      "name": "featured",
      "title": "Featured research card",
      "type": "object",
      "fields": [
       {
        "name": "link",
        "title": "Link",
        "type": "string",
        "description": "A web address, or a page of this site such as /news-events"
       },
       {
        "name": "photo",
        "title": "Photo",
        "type": "image"
       },
       {
        "name": "label",
        "title": "Small label above",
        "type": "string"
       },
       {
        "name": "title",
        "title": "Title",
        "type": "string"
       },
       {
        "name": "text",
        "title": "Text",
        "type": "text"
       },
       {
        "name": "button",
        "title": "Button",
        "type": "string"
       }
      ]
     },
     {
      "name": "collaborate",
      "title": "Collaborate card",
      "type": "object",
      "fields": [
       {
        "name": "label",
        "title": "Small label above",
        "type": "string"
       },
       {
        "name": "title",
        "title": "Title",
        "type": "string"
       },
       {
        "name": "text",
        "title": "Text",
        "type": "text"
       },
       {
        "name": "button",
        "title": "Button",
        "type": "string"
       }
      ]
     },
     {
      "name": "publications",
      "title": "Publications card",
      "type": "object",
      "fields": [
       {
        "name": "label",
        "title": "Small label above",
        "type": "string"
       },
       {
        "name": "title",
        "title": "Title",
        "type": "string"
       },
       {
        "name": "text",
        "title": "Text",
        "type": "text"
       },
       {
        "name": "button",
        "title": "Button",
        "type": "string"
       }
      ]
     }
    ]
   },
   {
    "name": "latest",
    "title": "Latest news (three cards)",
    "type": "object",
    "fields": [
     {
      "name": "title",
      "title": "Title",
      "type": "string"
     },
     {
      "name": "titleTeal",
      "title": "Title (part in teal)",
      "type": "string"
     },
     {
      "name": "viewAll",
      "title": "View all link",
      "type": "string"
     },
     {
      "name": "cards",
      "title": "Cards",
      "type": "array",
      "of": {
       "type": "object",
       "name": "v4_home_latest_cards",
       "fields": [
        {
         "name": "link",
         "title": "Link",
         "type": "string"
        },
        {
         "name": "image",
         "title": "Picture",
         "type": "image"
        },
        {
         "name": "category",
         "title": "Category",
         "type": "string"
        },
        {
         "name": "title",
         "title": "Title",
         "type": "string"
        },
        {
         "name": "date",
         "title": "Date shown",
         "type": "string"
        },
        {
         "name": "dateTime",
         "title": "Date (YYYY-MM)",
         "type": "string"
        }
       ]
      }
     }
    ]
   },
   {
    "name": "closing",
    "title": "Closing section",
    "type": "object",
    "fields": [
     {
      "name": "title",
      "title": "Title",
      "type": "string"
     },
     {
      "name": "titleTeal",
      "title": "Title (part in teal)",
      "type": "string"
     },
     {
      "name": "text",
      "title": "Text",
      "type": "string"
     },
     {
      "name": "button",
      "title": "Button",
      "type": "string"
     }
    ]
   }
  ]
 },
 {
  "id": "who",
  "title": "Who we are",
  "fields": [
   {
    "name": "page",
    "title": "Browser tab",
    "type": "object",
    "fields": [
     {
      "name": "browserTitle",
      "title": "Title in the browser tab",
      "type": "string"
     }
    ]
   },
   {
    "name": "about",
    "title": "About NZII",
    "type": "object",
    "fields": [
     {
      "name": "title",
      "title": "Title",
      "type": "string"
     },
     {
      "name": "titleTeal",
      "title": "Title (part in teal)",
      "type": "string"
     },
     {
      "name": "text1",
      "title": "Text 1",
      "type": "text"
     },
     {
      "name": "text2",
      "title": "Text 2",
      "type": "text"
     },
     {
      "name": "text3",
      "title": "Text 3",
      "type": "text"
     }
    ]
   },
   {
    "name": "principles",
    "title": "Our principles",
    "type": "object",
    "fields": [
     {
      "name": "title",
      "title": "Title",
      "type": "string"
     },
     {
      "name": "items",
      "title": "The principles",
      "type": "array",
      "of": {
       "type": "object",
       "name": "v4_who_principles_items",
       "fields": [
        {
         "name": "c",
         "title": "Colour",
         "type": "string"
        },
        {
         "name": "title",
         "title": "Title",
         "type": "string"
        },
        {
         "name": "text",
         "title": "Text",
         "type": "string"
        }
       ]
      }
     }
    ]
   },
   {
    "name": "team",
    "title": "NZII team",
    "type": "object",
    "fields": [
     {
      "name": "title",
      "title": "Title",
      "type": "string"
     },
     {
      "name": "lead",
      "title": "Introduction",
      "type": "string"
     },
     {
      "name": "leadershipTitle",
      "title": "Leadership title",
      "type": "string"
     },
     {
      "name": "piRole",
      "title": "Role under each Principal Investigator",
      "type": "string"
     },
     {
      "name": "piInstitution",
      "title": "Institution under each Principal Investigator",
      "type": "string"
     },
     {
      "name": "iitdTitle",
      "title": "IIT Delhi title",
      "type": "string"
     },
     {
      "name": "researchersTitle",
      "title": "Researchers title",
      "type": "string"
     },
     {
      "name": "adminTitle",
      "title": "Admin title",
      "type": "string"
     },
     {
      "name": "pastTitle",
      "title": "Past title",
      "type": "string"
     },
     {
      "name": "corePartnersTitle",
      "title": "Core partners title",
      "type": "string"
     },
     {
      "name": "photos",
      "title": "Photo strip",
      "type": "array",
      "of": {
       "type": "object",
       "name": "v4_who_team_photos",
       "fields": [
        {
         "name": "image",
         "title": "Picture",
         "type": "image"
        }
       ]
      }
     }
    ]
   },
   {
    "name": "collaborators",
    "title": "Collaborators",
    "type": "object",
    "fields": [
     {
      "name": "title",
      "title": "Title",
      "type": "string"
     },
     {
      "name": "lead",
      "title": "Introduction",
      "type": "text"
     },
     {
      "name": "newsLabel",
      "title": "Pop-up heading over their news",
      "type": "string"
     }
    ]
   },
   {
    "name": "advisory",
    "title": "Advisory Committee",
    "type": "object",
    "fields": [
     {
      "name": "title",
      "title": "Title",
      "type": "string"
     },
     {
      "name": "text",
      "title": "Text",
      "type": "text"
     }
    ]
   },
   {
    "name": "funders",
    "title": "Funders",
    "type": "object",
    "fields": [
     {
      "name": "title",
      "title": "Title",
      "type": "string"
     },
     {
      "name": "mainLogo",
      "title": "Main funder: logo",
      "type": "image"
     },
     {
      "name": "mainCaption",
      "title": "Main funder: caption",
      "type": "string"
     },
     {
      "name": "mainTitle",
      "title": "Main funder: title",
      "type": "string"
     },
     {
      "name": "mainText",
      "title": "Main funder: text",
      "type": "text"
     },
     {
      "name": "mainButton",
      "title": "Main funder: button",
      "type": "string"
     },
     {
      "name": "others",
      "title": "Other funders (tiles)",
      "type": "array",
      "of": {
       "type": "object",
       "name": "v4_who_funders_others",
       "fields": [
        {
         "name": "logo",
         "title": "Logo",
         "type": "image"
        },
        {
         "name": "name",
         "title": "Name",
         "type": "string"
        }
       ]
      }
     }
    ]
   },
   {
    "name": "involved",
    "title": "Get involved",
    "type": "object",
    "fields": [
     {
      "name": "title",
      "title": "Title",
      "type": "string"
     },
     {
      "name": "button1",
      "title": "First button",
      "type": "string"
     },
     {
      "name": "button2",
      "title": "Second button",
      "type": "string"
     },
     {
      "name": "button3",
      "title": "Third button",
      "type": "string"
     },
     {
      "name": "button4",
      "title": "Fourth button",
      "type": "string"
     }
    ]
   }
  ]
 },
 {
  "id": "people",
  "title": "Who we are: people and partners",
  "fields": [
   {
    "name": "pis",
    "title": "Principal Investigators",
    "type": "array",
    "of": {
     "type": "object",
     "name": "v4_people_pis",
     "fields": [
      {
       "name": "name",
       "title": "Name",
       "type": "string"
      },
      {
       "name": "photo",
       "title": "Photo",
       "type": "image"
      },
      {
       "name": "scholar",
       "title": "Google Scholar link",
       "type": "string"
      },
      {
       "name": "linkedin",
       "title": "LinkedIn link",
       "type": "string"
      }
     ]
    }
   },
   {
    "name": "researchers",
    "title": "Researchers",
    "type": "array",
    "of": {
     "type": "object",
     "name": "v4_people_researchers",
     "fields": [
      {
       "name": "name",
       "title": "Name",
       "type": "string"
      },
      {
       "name": "initials",
       "title": "Initials",
       "type": "string"
      },
      {
       "name": "role",
       "title": "Role",
       "type": "string"
      },
      {
       "name": "lead",
       "title": "Leads the research",
       "type": "boolean"
      },
      {
       "name": "alsoPi",
       "title": "Also a Principal Investigator",
       "type": "boolean"
      },
      {
       "name": "scholar",
       "title": "Google Scholar link",
       "type": "string"
      },
      {
       "name": "linkedin",
       "title": "LinkedIn link",
       "type": "string"
      },
      {
       "name": "orcid",
       "title": "ORCID link",
       "type": "string"
      }
     ]
    }
   },
   {
    "name": "admin",
    "title": "Admin and Communications team",
    "type": "array",
    "of": {
     "type": "object",
     "name": "v4_people_admin",
     "fields": [
      {
       "name": "name",
       "title": "Name",
       "type": "string"
      },
      {
       "name": "initials",
       "title": "Initials",
       "type": "string"
      },
      {
       "name": "role",
       "title": "Role",
       "type": "string"
      },
      {
       "name": "linkedin",
       "title": "LinkedIn link",
       "type": "string"
      },
      {
       "name": "scholar",
       "title": "Google Scholar link",
       "type": "string"
      },
      {
       "name": "orcid",
       "title": "ORCID link",
       "type": "string"
      }
     ]
    }
   },
   {
    "name": "past",
    "title": "Past researchers and collaborators",
    "type": "array",
    "of": {
     "type": "object",
     "name": "v4_people_past",
     "fields": [
      {
       "name": "name",
       "title": "Name",
       "type": "string"
      },
      {
       "name": "initials",
       "title": "Initials",
       "type": "string"
      },
      {
       "name": "role",
       "title": "Role",
       "type": "string"
      },
      {
       "name": "scholar",
       "title": "Google Scholar link",
       "type": "string"
      },
      {
       "name": "linkedin",
       "title": "LinkedIn link",
       "type": "string"
      }
     ]
    }
   },
   {
    "name": "corePartners",
    "title": "Core partners",
    "type": "array",
    "of": {
     "type": "object",
     "name": "v4_people_corePartners",
     "fields": [
      {
       "name": "key",
       "title": "Short code",
       "type": "string"
      },
      {
       "name": "name",
       "title": "Name",
       "type": "string"
      },
      {
       "name": "logo",
       "title": "Logo",
       "type": "image"
      },
      {
       "name": "desc",
       "title": "Description",
       "type": "text"
      },
      {
       "name": "team",
       "title": "Team",
       "type": "array",
       "of": {
        "type": "object",
        "name": "v4_people_corePartners_team",
        "fields": [
         {
          "name": "name",
          "title": "Name",
          "type": "string"
         },
         {
          "name": "initials",
          "title": "Initials",
          "type": "string"
         },
         {
          "name": "role",
          "title": "Role",
          "type": "string"
         },
         {
          "name": "lead",
          "title": "Leads the team",
          "type": "boolean"
         },
         {
          "name": "scholar",
          "title": "Google Scholar link",
          "type": "string"
         },
         {
          "name": "linkedin",
          "title": "LinkedIn link",
          "type": "string"
         },
         {
          "name": "orcid",
          "title": "ORCID link",
          "type": "string"
         }
        ]
       }
      },
      {
       "name": "shortName",
       "title": "Short name",
       "type": "string"
      }
     ]
    }
   },
   {
    "name": "collaborators",
    "title": "Collaborators",
    "type": "array",
    "of": {
     "type": "object",
     "name": "v4_people_collaborators",
     "fields": [
      {
       "name": "key",
       "title": "Short code",
       "type": "string"
      },
      {
       "name": "name",
       "title": "Name",
       "type": "string"
      },
      {
       "name": "role",
       "title": "Role",
       "type": "string"
      },
      {
       "name": "photo",
       "title": "Photo",
       "type": "image"
      },
      {
       "name": "scholar",
       "title": "Google Scholar link",
       "type": "string"
      },
      {
       "name": "linkedin",
       "title": "LinkedIn link",
       "type": "string"
      },
      {
       "name": "news",
       "title": "NZII news they took part in",
       "type": "array",
       "of": {
        "type": "object",
        "name": "v4_people_collaborators_news",
        "fields": [
         {
          "name": "id",
          "title": "Link name (#)",
          "type": "string"
         },
         {
          "name": "title",
          "title": "Title",
          "type": "string"
         },
         {
          "name": "meta",
          "title": "Date and place",
          "type": "string"
         },
         {
          "name": "date",
          "title": "Date (YYYY-MM)",
          "type": "string"
         }
        ]
       }
      }
     ]
    }
   }
  ]
 },
 {
  "id": "research",
  "title": "Research",
  "fields": [
   {
    "name": "page",
    "title": "Browser tab",
    "type": "object",
    "fields": [
     {
      "name": "browserTitle",
      "title": "Title in the browser tab",
      "type": "string"
     }
    ]
   },
   {
    "name": "hero",
    "title": "Top of the page",
    "type": "object",
    "fields": [
     {
      "name": "label",
      "title": "Small label above",
      "type": "string"
     },
     {
      "name": "title",
      "title": "Title",
      "type": "string"
     },
     {
      "name": "lead",
      "title": "Introduction",
      "type": "string"
     },
     {
      "name": "button1",
      "title": "First button",
      "type": "string"
     },
     {
      "name": "button2",
      "title": "Second button",
      "type": "string"
     }
    ]
   }
  ]
 },
 {
  "id": "publications",
  "title": "Publications",
  "fields": [
   {
    "name": "page",
    "title": "Browser tab",
    "type": "object",
    "fields": [
     {
      "name": "browserTitle",
      "title": "Title in the browser tab",
      "type": "string"
     }
    ]
   },
   {
    "name": "hero",
    "title": "Top of the page",
    "type": "object",
    "fields": [
     {
      "name": "title",
      "title": "Title",
      "type": "string"
     },
     {
      "name": "lead",
      "title": "Introduction",
      "type": "text"
     }
    ]
   },
   {
    "name": "types",
    "title": "Types of publication",
    "type": "array",
    "of": {
     "type": "object",
     "name": "v4_publications_types",
     "fields": [
      {
       "name": "key",
       "title": "Short code",
       "type": "string"
      },
      {
       "name": "label",
       "title": "Small label above",
       "type": "string"
      },
      {
       "name": "one",
       "title": "Name of one",
       "type": "string"
      }
     ]
    }
   },
   {
    "name": "items",
    "title": "Publications",
    "type": "array",
    "of": {
     "type": "object",
     "name": "v4_publications_items",
     "fields": [
      {
       "name": "type",
       "title": "Type",
       "type": "string"
      },
      {
       "name": "ym",
       "title": "Year and month (for ordering, YYYY-MM)",
       "type": "string"
      },
      {
       "name": "title",
       "title": "Title",
       "type": "text"
      },
      {
       "name": "venue",
       "title": "Where published",
       "type": "text"
      },
      {
       "name": "date",
       "title": "Date shown",
       "type": "string"
      },
      {
       "name": "authors",
       "title": "Authors",
       "type": "string"
      },
      {
       "name": "link",
       "title": "Link",
       "type": "text"
      },
      {
       "name": "status",
       "title": "Open or closed",
       "type": "string"
      },
      {
       "name": "news",
       "title": "News items",
       "type": "string"
      },
      {
       "name": "note",
       "title": "Note",
       "type": "text"
      }
     ]
    }
   },
   {
    "name": "labels",
    "title": "Buttons and labels",
    "type": "object",
    "fields": [
     {
      "name": "all",
      "title": "All",
      "type": "string"
     },
     {
      "name": "readPaper",
      "title": "Read paper",
      "type": "string"
     },
     {
      "name": "conferencePage",
      "title": "Conference page",
      "type": "string"
     },
     {
      "name": "readNews",
      "title": "Read news",
      "type": "string"
     }
    ]
   }
  ]
 },
 {
  "id": "insights",
  "title": "Insights",
  "fields": [
   {
    "name": "page",
    "title": "Browser tab",
    "type": "object",
    "fields": [
     {
      "name": "browserTitle",
      "title": "Title in the browser tab",
      "type": "string"
     }
    ]
   },
   {
    "name": "hero",
    "title": "Top of the page",
    "type": "object",
    "fields": [
     {
      "name": "title",
      "title": "Title",
      "type": "string"
     },
     {
      "name": "lead",
      "title": "Introduction",
      "type": "text"
     },
     {
      "name": "publicationsLink",
      "title": "Publications link",
      "type": "string"
     }
    ]
   },
   {
    "name": "items",
    "title": "Articles",
    "type": "array",
    "of": {
     "type": "string"
    }
   },
   {
    "name": "labels",
    "title": "Buttons and labels",
    "type": "object",
    "fields": [
     {
      "name": "empty",
      "title": "Empty",
      "type": "string"
     },
     {
      "name": "article",
      "title": "Article",
      "type": "string"
     },
     {
      "name": "readArticle",
      "title": "Read article",
      "type": "string"
     },
     {
      "name": "readPaper",
      "title": "Read paper",
      "type": "string"
     }
    ]
   }
  ]
 },
 {
  "id": "news",
  "title": "News & Events",
  "fields": [
   {
    "name": "page",
    "title": "Browser tab",
    "type": "object",
    "fields": [
     {
      "name": "browserTitle",
      "title": "Title in the browser tab",
      "type": "string"
     }
    ]
   },
   {
    "name": "hero",
    "title": "Top of the page",
    "type": "object",
    "fields": [
     {
      "name": "title",
      "title": "Title",
      "type": "string"
     },
     {
      "name": "titleTeal",
      "title": "Title (part in teal)",
      "type": "string"
     }
    ]
   },
   {
    "name": "events",
    "title": "Events",
    "type": "object",
    "fields": [
     {
      "name": "title",
      "title": "Events heading (for screen readers)",
      "type": "string"
     }
    ]
   },
   {
    "name": "items",
    "title": "News items (newest first)",
    "type": "array",
    "of": {
     "type": "object",
     "name": "v4_news_items",
     "fields": [
      {
       "name": "id",
       "title": "Link name (#)",
       "type": "string"
      },
      {
       "name": "year",
       "title": "Year",
       "type": "string"
      },
      {
       "name": "flag",
       "title": "Flag (e.g. Latest)",
       "type": "string"
      },
      {
       "name": "flagUpcoming",
       "title": "Flag in the \"upcoming\" colour",
       "type": "boolean"
      },
      {
       "name": "meta",
       "title": "Date and place on the card",
       "type": "string"
      },
      {
       "name": "title",
       "title": "Title",
       "type": "string"
      },
      {
       "name": "summary",
       "title": "Summary on the card",
       "type": "text"
      },
      {
       "name": "detail",
       "title": "Reading panel (\"Read more\")",
       "type": "object",
       "fields": [
        {
         "name": "meta",
         "title": "Date and place in the panel",
         "type": "string"
        },
        {
         "name": "summary",
         "title": "Summary in the panel",
         "type": "rich"
        },
        {
         "name": "body",
         "title": "Text",
         "type": "rich"
        },
        {
         "name": "flyer",
         "title": "Show the upcoming event’s flyer",
         "type": "boolean"
        },
        {
         "name": "flyerLinkText",
         "title": "Flyer link text",
         "type": "string"
        },
        {
         "name": "galleryText",
         "title": "Gallery link text",
         "type": "string"
        },
        {
         "name": "links",
         "title": "Links to other websites",
         "type": "array",
         "of": {
          "type": "object",
          "name": "v4_news_items_detail_links",
          "fields": [
           {
            "name": "text",
            "title": "Button text",
            "type": "string"
           },
           {
            "name": "url",
            "title": "Link",
            "type": "string"
           }
          ]
         }
        }
       ]
      },
      {
       "name": "face",
       "title": "Portrait",
       "type": "image"
      },
      {
       "name": "photosButton",
       "title": "Show a \"See the photos\" button",
       "type": "boolean"
      },
      {
       "name": "featured",
       "title": "Shown large",
       "type": "boolean"
      },
      {
       "name": "photo",
       "title": "Photo",
       "type": "image"
      },
      {
       "name": "badge",
       "title": "Logo badge",
       "type": "image"
      },
      {
       "name": "videos",
       "title": "Videos",
       "type": "array",
       "of": {
        "type": "object",
        "name": "v4_news_items_videos",
        "fields": [
         {
          "name": "url",
          "title": "Video link (YouTube)",
          "type": "string"
         },
         {
          "name": "label",
          "title": "Button text (e.g. Watch Day 1)",
          "type": "string"
         },
         {
          "name": "image",
          "title": "Picture",
          "type": "image"
         }
        ]
       }
      }
     ]
    }
   },
   {
    "name": "labels",
    "title": "Buttons and labels",
    "type": "object",
    "fields": [
     {
      "name": "readMore",
      "title": "Read more",
      "type": "string"
     },
     {
      "name": "seePhotos",
      "title": "See photos",
      "type": "string"
     },
     {
      "name": "close",
      "title": "Close",
      "type": "string"
     }
    ]
   }
  ]
 },
 {
  "id": "gallery",
  "title": "Gallery",
  "fields": [
   {
    "name": "page",
    "title": "Browser tab",
    "type": "object",
    "fields": [
     {
      "name": "browserTitle",
      "title": "Title in the browser tab",
      "type": "string"
     }
    ]
   },
   {
    "name": "hero",
    "title": "Top of the page",
    "type": "object",
    "fields": [
     {
      "name": "title",
      "title": "Title",
      "type": "string"
     },
     {
      "name": "lead",
      "title": "Introduction",
      "type": "string"
     }
    ]
   },
   {
    "name": "events",
    "title": "Events",
    "type": "array",
    "of": {
     "type": "object",
     "name": "v4_gallery_events",
     "fields": [
      {
       "name": "id",
       "title": "Link name (#)",
       "type": "string"
      },
      {
       "name": "title",
       "title": "Title",
       "type": "string"
      },
      {
       "name": "meta",
       "title": "Date and place",
       "type": "string"
      },
      {
       "name": "news",
       "title": "News item it belongs to (its link name)",
       "type": "string"
      },
      {
       "name": "items",
       "title": "Photos and videos",
       "type": "array",
       "of": {
        "type": "object",
        "name": "v4_gallery_events_items",
        "fields": [
         {
          "name": "image",
          "title": "Picture",
          "type": "image"
         },
         {
          "name": "video",
          "title": "Video link",
          "type": "string"
         },
         {
          "name": "label",
          "title": "Video button text",
          "type": "string"
         },
         {
          "name": "whole",
          "title": "Show the whole picture (no crop)",
          "type": "boolean",
          "description": "For designed cards and posters"
         }
        ]
       }
      }
     ]
    }
   },
   {
    "name": "labels",
    "title": "Buttons and labels",
    "type": "object",
    "fields": [
     {
      "name": "photos",
      "title": "Photos",
      "type": "string"
     },
     {
      "name": "videos",
      "title": "Videos",
      "type": "string"
     },
     {
      "name": "events",
      "title": "Events",
      "type": "string"
     },
     {
      "name": "readNews",
      "title": "Read news",
      "type": "string"
     },
     {
      "name": "openPhoto",
      "title": "Open photo",
      "type": "string"
     },
     {
      "name": "showFewer",
      "title": "Show fewer",
      "type": "string"
     },
     {
      "name": "showAll",
      "title": "Show all",
      "type": "string"
     },
     {
      "name": "more",
      "title": "More",
      "type": "string"
     },
     {
      "name": "previous",
      "title": "Previous",
      "type": "string"
     },
     {
      "name": "next",
      "title": "Next",
      "type": "string"
     }
    ]
   }
  ]
 },
 {
  "id": "collaborate",
  "title": "Collaborate with us",
  "fields": [
   {
    "name": "page",
    "title": "Browser tab",
    "type": "object",
    "fields": [
     {
      "name": "browserTitle",
      "title": "Title in the browser tab",
      "type": "string"
     }
    ]
   },
   {
    "name": "intro",
    "title": "Top of the page",
    "type": "object",
    "fields": [
     {
      "name": "title",
      "title": "Title",
      "type": "string"
     },
     {
      "name": "text1",
      "title": "Text 1",
      "type": "text"
     },
     {
      "name": "text2",
      "title": "Text 2",
      "type": "text"
     },
     {
      "name": "logo1",
      "title": "Logo 1",
      "type": "image"
     },
     {
      "name": "logo2",
      "title": "Logo 2",
      "type": "image"
     }
    ]
   },
   {
    "name": "round",
    "title": "Current round (panel)",
    "type": "object",
    "fields": [
     {
      "name": "live",
      "title": "Live",
      "type": "string"
     },
     {
      "name": "toBeConfirmed",
      "title": "To be confirmed",
      "type": "string"
     },
     {
      "name": "closed",
      "title": "Closed",
      "type": "string"
     },
     {
      "name": "closingSoon",
      "title": "Closing soon",
      "type": "string"
     },
     {
      "name": "daysLeft",
      "title": "Days left",
      "type": "string"
     },
     {
      "name": "themesLabel",
      "title": "Themes label",
      "type": "string"
     },
     {
      "name": "thematicCall",
      "title": "Thematic call",
      "type": "string"
     },
     {
      "name": "thematicCalls",
      "title": "Thematic calls",
      "type": "string"
     },
     {
      "name": "andOpenTopic",
      "title": "And open topic",
      "type": "string"
     },
     {
      "name": "nextDeadline",
      "title": "Next deadline",
      "type": "string"
     },
     {
      "name": "lastDate",
      "title": "Last date",
      "type": "string"
     },
     {
      "name": "whoLabel",
      "title": "Who can apply: label",
      "type": "string"
     },
     {
      "name": "whoText",
      "title": "Who can apply: text",
      "type": "text"
     },
     {
      "name": "button",
      "title": "Button",
      "type": "string"
     },
     {
      "name": "howToApply",
      "title": "How to apply",
      "type": "string"
     },
     {
      "name": "eoiForm",
      "title": "Eoi form",
      "type": "string"
     }
    ]
   },
   {
    "name": "calls",
    "title": "Call tiles",
    "type": "object",
    "fields": [
     {
      "name": "callWord",
      "title": "The word “Call”",
      "type": "string"
     },
     {
      "name": "openTopicText",
      "title": "Line on the open-topic tile",
      "type": "string"
     },
     {
      "name": "leadLabel",
      "title": "Before the lead’s name",
      "type": "string"
     }
    ]
   },
   {
    "name": "collaborators",
    "title": "Meet the collaborators",
    "type": "object",
    "fields": [
     {
      "name": "photo",
      "title": "Photo",
      "type": "image"
     },
     {
      "name": "title",
      "title": "Title",
      "type": "string"
     },
     {
      "name": "text",
      "title": "Text",
      "type": "text"
     },
     {
      "name": "button",
      "title": "Button",
      "type": "string"
     }
    ]
   },
   {
    "name": "question",
    "title": "Still have a question?",
    "type": "object",
    "fields": [
     {
      "name": "title",
      "title": "Title",
      "type": "string"
     },
     {
      "name": "textBefore",
      "title": "Text before the email",
      "type": "string"
     },
     {
      "name": "email",
      "title": "Email address",
      "type": "string"
     },
     {
      "name": "textMiddle",
      "title": "Text after the email",
      "type": "string"
     },
     {
      "name": "faqsLink",
      "title": "Faqs link",
      "type": "string"
     },
     {
      "name": "submitEoi",
      "title": "Submit eoi",
      "type": "string"
     },
     {
      "name": "howToSubmit",
      "title": "How to submit",
      "type": "string"
     },
     {
      "name": "fillForm",
      "title": "Fill form",
      "type": "string"
     }
    ]
   },
   {
    "name": "network",
    "title": "Network graphic",
    "type": "object",
    "fields": [
     {
      "name": "you",
      "title": "You",
      "type": "string"
     },
     {
      "name": "centre",
      "title": "Centre",
      "type": "string"
     },
     {
      "name": "centreSub",
      "title": "Centre sub",
      "type": "string"
     }
    ]
   }
  ]
 },
 {
  "id": "contact",
  "title": "Contact",
  "fields": [
   {
    "name": "page",
    "title": "Browser tab",
    "type": "object",
    "fields": [
     {
      "name": "browserTitle",
      "title": "Title in the browser tab",
      "type": "string"
     }
    ]
   },
   {
    "name": "hero",
    "title": "Top of the page",
    "type": "object",
    "fields": [
     {
      "name": "label",
      "title": "Small label above",
      "type": "string"
     },
     {
      "name": "title",
      "title": "Title",
      "type": "string"
     },
     {
      "name": "lead",
      "title": "Introduction",
      "type": "string"
     }
    ]
   }
  ]
 },
 {
  "id": "openCalls",
  "title": "Open Calls site",
  "fields": [
   {
    "name": "header",
    "title": "Header",
    "type": "object",
    "fields": [
     {
      "name": "nav",
      "title": "Logos",
      "type": "object",
      "fields": [
       {
        "name": "link1",
        "title": "Link: “Skip to content”",
        "type": "string"
       },
       {
        "name": "picture1",
        "title": "Picture: Net Zero India Initiative",
        "type": "image"
       },
       {
        "name": "picture2",
        "title": "Picture: Net Zero India Initiative",
        "type": "image"
       },
       {
        "name": "text1",
        "title": "Text: “Light”",
        "type": "string"
       },
       {
        "name": "text2",
        "title": "Text: “Dark”",
        "type": "string"
       },
       {
        "name": "text3",
        "title": "Text: “Light”",
        "type": "string"
       },
       {
        "name": "text4",
        "title": "Text: “Dark”",
        "type": "string"
       }
      ]
     },
     {
      "name": "mainNav",
      "title": "Menu",
      "type": "object",
      "fields": [
       {
        "name": "link1",
        "title": "Link: “Home”",
        "type": "string"
       },
       {
        "name": "link2",
        "title": "Link: “Open calls”",
        "type": "string"
       },
       {
        "name": "link3",
        "title": "Link: “Guidelines”",
        "type": "string"
       },
       {
        "name": "link4",
        "title": "Link: “FAQs”",
        "type": "string"
       },
       {
        "name": "link5",
        "title": "Link: “Express interest”",
        "type": "string"
       },
       {
        "name": "link6",
        "title": "Link: “NZII website”",
        "type": "string"
       }
      ]
     },
     {
      "name": "mobileNav",
      "title": "Menu on phones",
      "type": "object",
      "fields": [
       {
        "name": "link1",
        "title": "Link: “Home”",
        "type": "string"
       },
       {
        "name": "link2",
        "title": "Link: “Open calls”",
        "type": "string"
       },
       {
        "name": "link3",
        "title": "Link: “Guidelines”",
        "type": "string"
       },
       {
        "name": "link4",
        "title": "Link: “FAQs”",
        "type": "string"
       },
       {
        "name": "link5",
        "title": "Link: “Express interest”",
        "type": "string"
       },
       {
        "name": "link6",
        "title": "Link: “NZII website”",
        "type": "string"
       }
      ]
     }
    ]
   },
   {
    "name": "home",
    "title": "Home page",
    "type": "object",
    "fields": [
     {
      "name": "top",
      "title": "Top of the page",
      "type": "object",
      "fields": [
       {
        "name": "label1",
        "title": "Label: “Net Zero India Initiative · School of Public…”",
        "type": "string"
       },
       {
        "name": "title1",
        "title": "Title: “Collaborate on India’s net-zero transition. IIT Delhi –…”",
        "type": "rich"
       },
       {
        "name": "lead1",
        "title": "Introduction: “The Net Zero India Initiative (NZII) Research Frontiers…”",
        "type": "text"
       },
       {
        "name": "button1",
        "title": "Button: “See open calls”",
        "type": "string"
       },
       {
        "name": "button2",
        "title": "Button: “See collaboration process”",
        "type": "string"
       },
       {
        "name": "text1",
        "title": "Text: “To be confirmed”",
        "type": "string"
       },
       {
        "name": "text2",
        "title": "Text: “deadline for EOIs”",
        "type": "rich"
       }
      ]
     },
     {
      "name": "hwCalls",
      "title": "Open calls for collaboration",
      "type": "object",
      "fields": [
       {
        "name": "heading1",
        "title": "Heading: “Open calls for collaboration”",
        "type": "string"
       },
       {
        "name": "text1",
        "title": "Text: “Each thematic call sets out an indicative research…”",
        "type": "text"
       },
       {
        "name": "text2",
        "title": "Text: “If your interests fall outside the listed themes,…”",
        "type": "rich"
       }
      ]
     },
     {
      "name": "hwGuide",
      "title": "Collaboration process at a glance",
      "type": "object",
      "fields": [
       {
        "name": "heading1",
        "title": "Heading: “Collaboration process at a glance”",
        "type": "string"
       },
       {
        "name": "text1",
        "title": "Text: “How it works”",
        "type": "string"
       },
       {
        "name": "text2",
        "title": "Text: “Paired with IIT Delhi faculty”",
        "type": "string"
       },
       {
        "name": "text3",
        "title": "Text: “You and a named faculty member define the…”",
        "type": "text"
       },
       {
        "name": "text4",
        "title": "Text: “Who can apply”",
        "type": "string"
       },
       {
        "name": "text5",
        "title": "Text: “5+ years after PhD”",
        "type": "string"
       },
       {
        "name": "text6",
        "title": "Text: “Faculty members or research scientists at a recognised…”",
        "type": "text"
       },
       {
        "name": "text7",
        "title": "Text: “What NZII funds”",
        "type": "string"
       },
       {
        "name": "text8",
        "title": "Text: “A researcher, 3 to 12 months”",
        "type": "string"
       },
       {
        "name": "text9",
        "title": "Text: “Based mainly at IIT Delhi: a new hire…”",
        "type": "string"
       },
       {
        "name": "text10",
        "title": "Text: “How to apply”",
        "type": "string"
       },
       {
        "name": "text11",
        "title": "Text: “An expression of interest”",
        "type": "string"
       },
       {
        "name": "text12",
        "title": "Text: “A short online form, not a full proposal.…”",
        "type": "text"
       },
       {
        "name": "button1",
        "title": "Button: “Read the full guidelines”",
        "type": "string"
       },
       {
        "name": "documentCard1",
        "title": "Document card: “General guidelines”",
        "type": "string"
       },
       {
        "name": "documentCard2",
        "title": "Document card: “Round 2 open calls: all calls in one document”",
        "type": "string"
       },
       {
        "name": "documentCard3",
        "title": "Document card: “Expression of Interest (EOI) form”",
        "type": "string"
       }
      ]
     },
     {
      "name": "hwTimeline",
      "title": "Important dates",
      "type": "object",
      "fields": [
       {
        "name": "heading1",
        "title": "Heading: “Important dates”",
        "type": "string"
       },
       {
        "name": "text1",
        "title": "Text: “Deadline for EOIs”",
        "type": "rich"
       },
       {
        "name": "text2",
        "title": "Text: “To be confirmed”",
        "type": "string"
       },
       {
        "name": "text3",
        "title": "Text: “Shortlisting”",
        "type": "string"
       },
       {
        "name": "text4",
        "title": "Text: “To be confirmed”",
        "type": "string"
       },
       {
        "name": "text5",
        "title": "Text: “Collaboration (3 to 12 months)”",
        "type": "string"
       },
       {
        "name": "text6",
        "title": "Text: “To be confirmed”",
        "type": "string"
       }
      ]
     },
     {
      "name": "hwProgramme",
      "title": "About the programme",
      "type": "object",
      "fields": [
       {
        "name": "picture1",
        "title": "Picture: School of Public Policy, IIT Delhi",
        "type": "image"
       },
       {
        "name": "picture2",
        "title": "Picture: Schmidt Sciences",
        "type": "image"
       },
       {
        "name": "text1",
        "title": "Text: “The Net Zero India Initiative is led by…”",
        "type": "rich"
       }
      ]
     },
     {
      "name": "hwContact",
      "title": "Questions? (contact)",
      "type": "object",
      "fields": [
       {
        "name": "label1",
        "title": "Label: “Questions?”",
        "type": "string"
       },
       {
        "name": "text1",
        "title": "Text: “Ms Ashwini Mudgal”",
        "type": "string"
       },
       {
        "name": "link1",
        "title": "Link: “ashwinim.cstaff@iitd.ac.in”",
        "type": "string"
       },
       {
        "name": "button1",
        "title": "Button: “Email us”",
        "type": "string"
       },
       {
        "name": "text2",
        "title": "Text: “With Dr Kaveri Iychettira and Dr Ekta Baranwal…”",
        "type": "string"
       }
      ]
     },
     {
      "name": "toc",
      "title": "On this page",
      "type": "object",
      "fields": [
       {
        "name": "label1",
        "title": "Label: “On this page”",
        "type": "string"
       },
       {
        "name": "link1",
        "title": "Link: “Open calls”",
        "type": "string"
       },
       {
        "name": "link2",
        "title": "Link: “Collaboration process at a glance”",
        "type": "string"
       },
       {
        "name": "link3",
        "title": "Link: “Important dates”",
        "type": "string"
       },
       {
        "name": "link4",
        "title": "Link: “About and contact”",
        "type": "string"
       }
      ]
     }
    ]
   },
   {
    "name": "allCalls",
    "title": "Open calls page",
    "type": "object",
    "fields": [
     {
      "name": "top",
      "title": "Top",
      "type": "object",
      "fields": [
       {
        "name": "label1",
        "title": "Label: “Research collaboration”",
        "type": "string"
       },
       {
        "name": "title1",
        "title": "Title: “Open calls”",
        "type": "rich"
       },
       {
        "name": "lead1",
        "title": "Introduction: “Every research collaboration call from the Net Zero…”",
        "type": "text"
       }
      ]
     },
     {
      "name": "section1",
      "title": "The round",
      "type": "object",
      "fields": [
       {
        "name": "label1",
        "title": "Label: “Round 2”",
        "type": "string"
       },
       {
        "name": "heading1",
        "title": "Heading: “Calls for research collaboration”",
        "type": "string"
       },
       {
        "name": "text1",
        "title": "Text: “No calls match this filter.”",
        "type": "string"
       }
      ]
     }
    ]
   },
   {
    "name": "guidelines",
    "title": "Guidelines page",
    "type": "object",
    "fields": [
     {
      "name": "top",
      "title": "Top",
      "type": "object",
      "fields": [
       {
        "name": "label1",
        "title": "Label: “NZII Research Frontiers Network”",
        "type": "string"
       },
       {
        "name": "title1",
        "title": "Title: “Open Call: General Guidelines and Application Process”",
        "type": "rich"
       },
       {
        "name": "lead1",
        "title": "Introduction: “How the collaboration works, who can apply, and…”",
        "type": "rich"
       },
       {
        "name": "documentCard1",
        "title": "Document card: “Download the guidelines”",
        "type": "string"
       },
       {
        "name": "documentCard2",
        "title": "Document card: “Download the call document”",
        "type": "string"
       },
       {
        "name": "button1",
        "title": "Button: “Fill in the EOI form”",
        "type": "string"
       }
      ]
     },
     {
      "name": "glAbout",
      "title": "About NZII",
      "type": "object",
      "fields": [
       {
        "name": "heading1",
        "title": "Heading: “About NZII”",
        "type": "string"
       },
       {
        "name": "text1",
        "title": "Text: “The Net Zero India Initiative (NZII) Research Frontiers…”",
        "type": "text"
       },
       {
        "name": "text2",
        "title": "Text: “It is one of the Research Frontier Networks…”",
        "type": "text"
       },
       {
        "name": "text3",
        "title": "Text: “Through the network, NZII aims to build a…”",
        "type": "text"
       }
      ]
     },
     {
      "name": "glCollab",
      "title": "What the collaboration involves",
      "type": "object",
      "fields": [
       {
        "name": "heading1",
        "title": "Heading: “What the collaboration involves”",
        "type": "string"
       },
       {
        "name": "text1",
        "title": "Text: “A designated faculty member at IIT Delhi and…”",
        "type": "text"
       },
       {
        "name": "text2",
        "title": "Text: “Collaborations address research questions that help envision development-enabling…”",
        "type": "text"
       },
       {
        "name": "text3",
        "title": "Text: “NZII publishes thematic calls, each setting out an…”",
        "type": "rich"
       },
       {
        "name": "text4",
        "title": "Text: “If your interests fall outside the listed themes,…”",
        "type": "rich"
       }
      ]
     },
     {
      "name": "glResearcher",
      "title": "The researcher",
      "type": "object",
      "fields": [
       {
        "name": "heading1",
        "title": "Heading: “The researcher”",
        "type": "string"
       },
       {
        "name": "text1",
        "title": "Text: “Each collaboration is carried out by a researcher…”",
        "type": "text"
       },
       {
        "name": "text2",
        "title": "Text: “A new hire”",
        "type": "string"
       },
       {
        "name": "text3",
        "title": "Text: “A researcher with a master’s degree or PhD,…”",
        "type": "text"
       },
       {
        "name": "text4",
        "title": "Text: “The collaborator’s PhD student”",
        "type": "string"
       },
       {
        "name": "text5",
        "title": "Text: “A doctoral student of the academic collaborator who…”",
        "type": "text"
       },
       {
        "name": "text6",
        "title": "Text: “The academic collaborator provides research guidance throughout and…”",
        "type": "text"
       }
      ]
     },
     {
      "name": "glFunds",
      "title": "What NZII funds",
      "type": "object",
      "fields": [
       {
        "name": "heading1",
        "title": "Heading: “What NZII funds”",
        "type": "string"
       },
       {
        "name": "text1",
        "title": "Text: “Participation in the network is not a research…”",
        "type": "text"
       },
       {
        "name": "item1",
        "title": "List item: “For a new hire: their position at IIT…”",
        "type": "rich"
       },
       {
        "name": "item2",
        "title": "List item: “For the collaborator’s PhD student: support for their…”",
        "type": "rich"
       },
       {
        "name": "item3",
        "title": "List item: “Where needed: a short visit by the academic…”",
        "type": "rich"
       },
       {
        "name": "text2",
        "title": "Text: “All support is subject to the approved budget…”",
        "type": "string"
       }
      ]
     },
     {
      "name": "glWho",
      "title": "Who can apply",
      "type": "object",
      "fields": [
       {
        "name": "heading1",
        "title": "Heading: “Who can apply”",
        "type": "string"
       },
       {
        "name": "text1",
        "title": "Text: “The call is open to academic collaborators who…”",
        "type": "string"
       },
       {
        "name": "item1",
        "title": "List item: “a faculty member (assistant, associate or full professor)…”",
        "type": "text"
       },
       {
        "name": "item2",
        "title": "List item: “at least five years of research experience after…”",
        "type": "string"
       },
       {
        "name": "item3",
        "title": "List item: “expertise relevant to one of the thematic areas,…”",
        "type": "string"
       },
       {
        "name": "text2",
        "title": "Text: “You can apply individually or as a group.…”",
        "type": "text"
       },
       {
        "name": "text3",
        "title": "Text: “You may also name researchers at your own…”",
        "type": "text"
       }
      ]
     },
     {
      "name": "glEoi",
      "title": "What to include in your EOI",
      "type": "object",
      "fields": [
       {
        "name": "heading1",
        "title": "Heading: “What to include in your EOI”",
        "type": "string"
       },
       {
        "name": "text1",
        "title": "Text: “Submit your EOI through the online EOI form.…”",
        "type": "rich"
       },
       {
        "name": "item1",
        "title": "List item: “your academic and institutional profile;”",
        "type": "string"
       },
       {
        "name": "item2",
        "title": "List item: “your relevant research expertise and experience;”",
        "type": "string"
       },
       {
        "name": "item3",
        "title": "List item: “selected publications and research projects;”",
        "type": "string"
       },
       {
        "name": "item4",
        "title": "List item: “your interest in the thematic area and which…”",
        "type": "text"
       },
       {
        "name": "item5",
        "title": "List item: “a suggested research direction, with potential research questions…”",
        "type": "string"
       },
       {
        "name": "item6",
        "title": "List item: “how the research could contribute to NZII’s objectives.”",
        "type": "string"
       },
       {
        "name": "text2",
        "title": "Text: “You are welcome to propose changes to the…”",
        "type": "text"
       }
      ]
     },
     {
      "name": "glProcess",
      "title": "Process and timeline",
      "type": "object",
      "fields": [
       {
        "name": "heading1",
        "title": "Heading: “Process and timeline”",
        "type": "string"
       },
       {
        "name": "subheading1",
        "title": "Subheading: “Calls published”",
        "type": "string"
       },
       {
        "name": "text1",
        "title": "Text: “NZII publishes thematic and open-topic calls on its…”",
        "type": "string"
       },
       {
        "name": "subheading2",
        "title": "Subheading: “EOI submission”",
        "type": "string"
       },
       {
        "name": "text2",
        "title": "Text: “Interested academics submit EOIs through the online form…”",
        "type": "rich"
       },
       {
        "name": "subheading3",
        "title": "Subheading: “Review of EOIs”",
        "type": "string"
       },
       {
        "name": "text3",
        "title": "Text: “The NZII team reviews the EOIs to understand…”",
        "type": "text"
       },
       {
        "name": "subheading4",
        "title": "Subheading: “Discussions”",
        "type": "string"
       },
       {
        "name": "text4",
        "title": "Text: “The NZII team engages with prospective academic collaborators…”",
        "type": "text"
       },
       {
        "name": "subheading5",
        "title": "Subheading: “Joint research plan”",
        "type": "string"
       },
       {
        "name": "text5",
        "title": "Text: “The academic collaborator and their IIT Delhi counterpart…”",
        "type": "text"
       },
       {
        "name": "subheading6",
        "title": "Subheading: “Researcher appointment”",
        "type": "string"
       },
       {
        "name": "text6",
        "title": "Text: “The researcher, either a new hire or the…”",
        "type": "text"
       }
      ]
     },
     {
      "name": "glTerms",
      "title": "Terms and conditions",
      "type": "object",
      "fields": [
       {
        "name": "heading1",
        "title": "Heading: “Terms and conditions”",
        "type": "string"
       },
       {
        "name": "item1",
        "title": "List item: “Submitting an EOI does not guarantee an offer…”",
        "type": "rich"
       },
       {
        "name": "item2",
        "title": "List item: “The collaborating academic and NZII will work together…”",
        "type": "text"
       },
       {
        "name": "item3",
        "title": "List item: “The researcher’s recruitment, funding, affiliation and placement are…”",
        "type": "text"
       },
       {
        "name": "item4",
        "title": "List item: “Research outputs, including models, code, data and documentation,…”",
        "type": "text"
       },
       {
        "name": "item5",
        "title": "List item: “Publications, authorship, intellectual property and dissemination will be…”",
        "type": "text"
       },
       {
        "name": "item6",
        "title": "List item: “NZII may modify the call process or timelines…”",
        "type": "string"
       }
      ]
     },
     {
      "name": "glNext",
      "title": "Questions",
      "type": "object",
      "fields": [
       {
        "name": "heading1",
        "title": "Heading: “Questions”",
        "type": "string"
       },
       {
        "name": "text1",
        "title": "Text: “Write to Ashwini Mudgal at ashwinim.cstaff@iitd.ac.in, or read…”",
        "type": "rich"
       },
       {
        "name": "button1",
        "title": "Button: “See the open calls”",
        "type": "string"
       }
      ]
     }
    ]
   },
   {
    "name": "faqs",
    "title": "FAQs page",
    "type": "object",
    "fields": [
     {
      "name": "top",
      "title": "Top",
      "type": "object",
      "fields": [
       {
        "name": "label1",
        "title": "Label: “Current round: Round 2”",
        "type": "string"
       },
       {
        "name": "title1",
        "title": "Title: “Frequently asked questions”",
        "type": "rich"
       },
       {
        "name": "lead1",
        "title": "Introduction: “Answers to the questions we receive most often.…”",
        "type": "rich"
       }
      ]
     },
     {
      "name": "groups",
      "title": "Questions and answers",
      "type": "array",
      "of": {
       "type": "object",
       "name": "v4_openCalls_faqs_groups",
       "fields": [
        {
         "name": "title",
         "title": "Title",
         "type": "string"
        },
        {
         "name": "questions",
         "title": "Questions",
         "type": "array",
         "of": {
          "type": "object",
          "name": "v4_openCalls_faqs_groups_questions",
          "fields": [
           {
            "name": "question",
            "title": "Question",
            "type": "string"
           },
           {
            "name": "answer",
            "title": "Answer",
            "type": "rich"
           }
          ]
         }
        }
       ]
      }
     }
    ]
   },
   {
    "name": "eoiForm",
    "title": "EOI form page (the text above the form)",
    "type": "object",
    "fields": [
     {
      "name": "top",
      "title": "Top",
      "type": "object",
      "fields": [
       {
        "name": "label1",
        "title": "Label: “NZII Academic Research Collaboration Programme”",
        "type": "string"
       },
       {
        "name": "title1",
        "title": "Title: “Expression of Interest (EOI) form”",
        "type": "rich"
       },
       {
        "name": "lead1",
        "title": "Introduction: “The Net Zero India Initiative (NZII) at IIT…”",
        "type": "text"
       },
       {
        "name": "text1",
        "title": "Text: “This form is intended to provide a brief…”",
        "type": "text"
       },
       {
        "name": "text2",
        "title": "Text: “Applicants interested in multiple thematic areas are requested…”",
        "type": "text"
       }
      ]
     }
    ]
   },
   {
    "name": "afterSending",
    "title": "After sending an EOI",
    "type": "object",
    "fields": [
     {
      "name": "top",
      "title": "Top",
      "type": "object",
      "fields": [
       {
        "name": "text1",
        "title": "Text: “Preview only”",
        "type": "string"
       },
       {
        "name": "title1",
        "title": "Title: “Your answers were not sent.”",
        "type": "rich"
       },
       {
        "name": "lead1",
        "title": "Introduction: “This form is a preview and is not…”",
        "type": "rich"
       },
       {
        "name": "label1",
        "title": "Label: “Reference (preview)”",
        "type": "string"
       },
       {
        "name": "button1",
        "title": "Button: “Back to open calls”",
        "type": "string"
       },
       {
        "name": "button2",
        "title": "Button: “Read the FAQs”",
        "type": "string"
       }
      ]
     },
     {
      "name": "section1",
      "title": "What you filled in",
      "type": "object",
      "fields": [
       {
        "name": "heading1",
        "title": "Heading: “What you filled in”",
        "type": "string"
       }
      ]
     },
     {
      "name": "section2",
      "title": "What happens next",
      "type": "object",
      "fields": [
       {
        "name": "heading1",
        "title": "Heading: “What happens next”",
        "type": "string"
       },
       {
        "name": "text5",
        "title": "Text: “EOI deadline”",
        "type": "string"
       },
       {
        "name": "text1",
        "title": "Text: “EOIs close. NZII reviews every EOI.”",
        "type": "string"
       },
       {
        "name": "text6",
        "title": "Text: “Shortlisting”",
        "type": "string"
       },
       {
        "name": "text2",
        "title": "Text: “Shortlisted applicants are invited for discussions.”",
        "type": "string"
       },
       {
        "name": "text3",
        "title": "Text: “Collaboration”",
        "type": "string"
       },
       {
        "name": "text4",
        "title": "Text: “The research scope and plan are developed jointly…”",
        "type": "string"
       }
      ]
     }
    ]
   },
   {
    "name": "privacy",
    "title": "Privacy notice",
    "type": "object",
    "fields": [
     {
      "name": "top",
      "title": "Top",
      "type": "object",
      "fields": [
       {
        "name": "label1",
        "title": "Label: “Open calls”",
        "type": "string"
       },
       {
        "name": "title1",
        "title": "Title: “Privacy notice”",
        "type": "rich"
       },
       {
        "name": "lead1",
        "title": "Introduction: “How we handle the information you give us…”",
        "type": "string"
       }
      ]
     },
     {
      "name": "section1",
      "title": "Who we are",
      "type": "object",
      "fields": [
       {
        "name": "heading1",
        "title": "Heading: “Who we are”",
        "type": "string"
       },
       {
        "name": "text1",
        "title": "Text: “The Net Zero India Initiative at the School…”",
        "type": "text"
       }
      ]
     },
     {
      "name": "section2",
      "title": "What we collect",
      "type": "object",
      "fields": [
       {
        "name": "heading1",
        "title": "Heading: “What we collect”",
        "type": "string"
       },
       {
        "name": "item1",
        "title": "List item: “Your name, contact details, designation and organisation.”",
        "type": "string"
       },
       {
        "name": "item2",
        "title": "List item: “Your answers, research plan and CV.”",
        "type": "string"
       }
      ]
     },
     {
      "name": "section3",
      "title": "Why we use it",
      "type": "object",
      "fields": [
       {
        "name": "heading1",
        "title": "Heading: “Why we use it”",
        "type": "string"
       },
       {
        "name": "item1",
        "title": "List item: “To assess your application and tell you the…”",
        "type": "string"
       },
       {
        "name": "item2",
        "title": "List item: “To arrange your visit, honorarium and travel if…”",
        "type": "string"
       },
       {
        "name": "text1",
        "title": "Text: “We use your information only with your consent,…”",
        "type": "text"
       }
      ]
     },
     {
      "name": "section4",
      "title": "Who sees it",
      "type": "object",
      "fields": [
       {
        "name": "heading1",
        "title": "Heading: “Who sees it”",
        "type": "string"
       },
       {
        "name": "text1",
        "title": "Text: “The NZII team at IIT Delhi and the…”",
        "type": "text"
       }
      ]
     },
     {
      "name": "section5",
      "title": "How long we keep it",
      "type": "object",
      "fields": [
       {
        "name": "heading1",
        "title": "Heading: “How long we keep it”",
        "type": "string"
       },
       {
        "name": "text1",
        "title": "Text: “[Retention period to be confirmed by IIT Delhi.]…”",
        "type": "text"
       }
      ]
     },
     {
      "name": "section6",
      "title": "Your rights",
      "type": "object",
      "fields": [
       {
        "name": "heading1",
        "title": "Heading: “Your rights”",
        "type": "string"
       },
       {
        "name": "text1",
        "title": "Text: “You can ask to see, correct or delete…”",
        "type": "rich"
       }
      ]
     }
    ]
   },
   {
    "name": "footer",
    "title": "Footer",
    "type": "object",
    "fields": [
     {
      "name": "footer",
      "title": "Footer",
      "type": "object",
      "fields": [
       {
        "name": "picture1",
        "title": "Picture: Net Zero India Initiative",
        "type": "image"
       },
       {
        "name": "picture2",
        "title": "Picture: Net Zero India Initiative",
        "type": "image"
       },
       {
        "name": "text1",
        "title": "Text: “The Net Zero India Initiative brings together research,…”",
        "type": "text"
       },
       {
        "name": "text2",
        "title": "Text: “Net Zero India Initiative · Research, pathways and…”",
        "type": "string"
       },
       {
        "name": "text3",
        "title": "Text: “Made for curiosity, grounded in evidence.”",
        "type": "string"
       }
      ]
     },
     {
      "name": "ftNav",
      "title": "Footer links",
      "type": "object",
      "fields": [
       {
        "name": "link1",
        "title": "Link: “About NZII”",
        "type": "string"
       },
       {
        "name": "link2",
        "title": "Link: “People & Partners”",
        "type": "string"
       }
      ]
     }
    ]
   },
   {
    "name": "labels",
    "title": "Labels the page writes (statuses, buttons, call pages)",
    "type": "object",
    "fields": [
     {
      "name": "toBeConfirmed",
      "title": "To be confirmed",
      "type": "string"
     },
     {
      "name": "closed",
      "title": "Closed",
      "type": "string"
     },
     {
      "name": "live",
      "title": "Live",
      "type": "string"
     },
     {
      "name": "closingSoon",
      "title": "Closing soon",
      "type": "string"
     },
     {
      "name": "toBeAssigned",
      "title": "To be assigned",
      "type": "string"
     },
     {
      "name": "fillInOnline",
      "title": "Fill in online",
      "type": "string"
     },
     {
      "name": "academicLead",
      "title": "Academic lead",
      "type": "string"
     },
     {
      "name": "closes",
      "title": "Closes",
      "type": "string"
     },
     {
      "name": "callDocument",
      "title": "Call document",
      "type": "string"
     },
     {
      "name": "readTheCall",
      "title": "Read the call",
      "type": "string"
     },
     {
      "name": "nextClosing",
      "title": "Next closing",
      "type": "string"
     },
     {
      "name": "decision",
      "title": "Shortlisting date",
      "type": "string"
     },
     {
      "name": "all",
      "title": "All",
      "type": "string"
     },
     {
      "name": "closedOn",
      "title": "Closed on",
      "type": "string"
     },
     {
      "name": "of",
      "title": "Of",
      "type": "string"
     },
     {
      "name": "callsOpen",
      "title": "Calls open",
      "type": "string"
     },
     {
      "name": "day",
      "title": "Day",
      "type": "string"
     },
     {
      "name": "days",
      "title": "Days",
      "type": "string"
     },
     {
      "name": "leftToApply",
      "title": "Left to apply",
      "type": "string"
     },
     {
      "name": "nextDeadline",
      "title": "Next deadline",
      "type": "string"
     },
     {
      "name": "applicationDeadline",
      "title": "Application deadline",
      "type": "string"
     },
     {
      "name": "applicationsClosed",
      "title": "Applications closed",
      "type": "string"
     },
     {
      "name": "thematicCall",
      "title": "Thematic call",
      "type": "string"
     },
     {
      "name": "thematicCalls",
      "title": "Thematic calls",
      "type": "string"
     },
     {
      "name": "andOpenTopic",
      "title": "And open topic",
      "type": "string"
     },
     {
      "name": "forResearch",
      "title": "For research",
      "type": "string"
     },
     {
      "name": "availableSoon",
      "title": "Available soon",
      "type": "string"
     },
     {
      "name": "dayToGo",
      "title": "Day to go",
      "type": "string"
     },
     {
      "name": "daysToGo",
      "title": "Days to go",
      "type": "string"
     },
     {
      "name": "liveNow",
      "title": "Live now",
      "type": "string"
     },
     {
      "name": "latestCall",
      "title": "Latest call",
      "type": "string"
     },
     {
      "name": "daysLeft",
      "title": "Days left",
      "type": "string"
     },
     {
      "name": "deadlineTbc",
      "title": "Deadline tbc",
      "type": "string"
     },
     {
      "name": "readThisCall",
      "title": "Read this call",
      "type": "string"
     },
     {
      "name": "viewMore",
      "title": "View more",
      "type": "string"
     },
     {
      "name": "call",
      "title": "Call",
      "type": "string"
     },
     {
      "name": "closesLower",
      "title": "Closes lower",
      "type": "string"
     },
     {
      "name": "deadlineTbcLower",
      "title": "Deadline tbc lower",
      "type": "string"
     },
     {
      "name": "expressInterest",
      "title": "Express interest",
      "type": "string"
     },
     {
      "name": "applicationsClosedButton",
      "title": "Applications closed button",
      "type": "string"
     },
     {
      "name": "readMore",
      "title": "Read more",
      "type": "string"
     },
     {
      "name": "aboutThisCall",
      "title": "About this call",
      "type": "string"
     },
     {
      "name": "aboutTheResearch",
      "title": "About the research",
      "type": "string"
     },
     {
      "name": "scope",
      "title": "Indicative scope",
      "type": "string"
     },
     {
      "name": "eoiExplain",
      "title": "Eoi explain",
      "type": "string"
     },
     {
      "name": "fullListBefore",
      "title": "Full list before",
      "type": "string"
     },
     {
      "name": "onlineEoiForm",
      "title": "Online eoi form",
      "type": "string"
     },
     {
      "name": "deliverables",
      "title": "Deliverables",
      "type": "string"
     },
     {
      "name": "expertise",
      "title": "Expertise sought",
      "type": "string"
     },
     {
      "name": "collaboration",
      "title": "What the collaboration involves",
      "type": "string"
     },
     {
      "name": "howToApply",
      "title": "How to apply",
      "type": "string"
     },
     {
      "name": "fillInThe",
      "title": "Fill in the",
      "type": "string"
     },
     {
      "name": "importantDates",
      "title": "Important dates",
      "type": "string"
     },
     {
      "name": "applyBy",
      "title": "Apply by",
      "type": "string"
     },
     {
      "name": "toBeConfirmedLower",
      "title": "To be confirmed lower",
      "type": "string"
     },
     {
      "name": "readGuidelines",
      "title": "Read guidelines",
      "type": "string"
     },
     {
      "name": "documentWord",
      "title": "Document word",
      "type": "string"
     },
     {
      "name": "generalGuidelines",
      "title": "General guidelines",
      "type": "string"
     },
     {
      "name": "eoiForm",
      "title": "Eoi form",
      "type": "string"
     },
     {
      "name": "allCalls",
      "title": "All calls",
      "type": "string"
     },
     {
      "name": "startingPoints",
      "title": "Starting points",
      "type": "text"
     },
     {
      "name": "applicationDeadlineLabel",
      "title": "Application deadline label",
      "type": "string"
     },
     {
      "name": "applicationStatus",
      "title": "Application status",
      "type": "string"
     },
     {
      "name": "documents",
      "title": "Documents",
      "type": "string"
     },
     {
      "name": "whoCanApply",
      "title": "Who can apply",
      "type": "string"
     },
     {
      "name": "whoCanApplyText",
      "title": "Who can apply text",
      "type": "text"
     },
     {
      "name": "howItWorks",
      "title": "How it works",
      "type": "string"
     },
     {
      "name": "showLess",
      "title": "Show less",
      "type": "string"
     },
     {
      "name": "crumbHome",
      "title": "Crumb home",
      "type": "string"
     },
     {
      "name": "crumbAllCalls",
      "title": "Crumb all calls",
      "type": "string"
     },
     {
      "name": "crumbFaqs",
      "title": "Crumb faqs",
      "type": "string"
     },
     {
      "name": "crumbSubmitted",
      "title": "Crumb submitted",
      "type": "string"
     },
     {
      "name": "crumbPrivacy",
      "title": "Crumb privacy",
      "type": "string"
     },
     {
      "name": "graphicIit",
      "title": "Graphic iit",
      "type": "string"
     },
     {
      "name": "graphicDelhi",
      "title": "Graphic delhi",
      "type": "string"
     },
     {
      "name": "graphicSchmidt",
      "title": "Graphic schmidt",
      "type": "string"
     },
     {
      "name": "graphicSciences",
      "title": "Graphic sciences",
      "type": "string"
     },
     {
      "name": "graphicNetZero",
      "title": "Graphic net zero",
      "type": "string"
     },
     {
      "name": "graphicAcademic",
      "title": "Graphic academic",
      "type": "string"
     },
     {
      "name": "graphicCollaborator",
      "title": "Graphic collaborator",
      "type": "string"
     },
     {
      "name": "graphicIitDelhi",
      "title": "Graphic iit delhi",
      "type": "string"
     },
     {
      "name": "graphicFaculty",
      "title": "Graphic faculty",
      "type": "string"
     },
     {
      "name": "graphicResearcher",
      "title": "Graphic researcher",
      "type": "string"
     }
    ]
   },
   {
    "name": "round",
    "title": "The round and its calls",
    "type": "object",
    "fields": [
     {
      "name": "name",
      "title": "Round name (e.g. Round 2)",
      "type": "string"
     },
     {
      "name": "deadline",
      "title": "Last date",
      "type": "string"
     },
     {
      "name": "decision",
      "title": "Shortlisting date",
      "type": "string"
     },
     {
      "name": "eoi",
      "title": "EOI form address (if somewhere else)",
      "type": "string"
     },
     {
      "name": "commonDoc",
      "title": "All calls in one document (PDF)",
      "type": "object",
      "fields": [
       {
        "name": "file",
        "title": "File (PDF)",
        "type": "file"
       },
       {
        "name": "pages",
        "title": "Pages",
        "type": "number"
       },
       {
        "name": "kb",
        "title": "Size (KB)",
        "type": "number"
       }
      ]
     },
     {
      "name": "guidelinesDoc",
      "title": "General guidelines (PDF)",
      "type": "object",
      "fields": [
       {
        "name": "file",
        "title": "File (PDF)",
        "type": "file"
       },
       {
        "name": "pages",
        "title": "Pages",
        "type": "number"
       },
       {
        "name": "kb",
        "title": "Size (KB)",
        "type": "number"
       }
      ]
     },
     {
      "name": "collaboration",
      "title": "What the collaboration involves",
      "type": "text"
     },
     {
      "name": "howToApply",
      "title": "How to apply",
      "type": "text"
     },
     {
      "name": "calls",
      "title": "Calls",
      "type": "array",
      "of": {
       "type": "object",
       "name": "v4_openCalls_round_calls",
       "fields": [
        {
         "name": "id",
         "title": "Link name (#call-…)",
         "type": "string"
        },
        {
         "name": "no",
         "title": "Number",
         "type": "number"
        },
        {
         "name": "theme",
         "title": "Theme",
         "type": "string"
        },
        {
         "name": "title",
         "title": "Title",
         "type": "text"
        },
        {
         "name": "lead",
         "title": "NZII Academic Lead",
         "type": "string"
        },
        {
         "name": "leadRole",
         "title": "Lead’s role",
         "type": "string"
        },
        {
         "name": "about",
         "title": "About the call (paragraphs)",
         "type": "array",
         "of": {
          "type": "text"
         }
        },
        {
         "name": "scopeIntro",
         "title": "Before the scope",
         "type": "array",
         "of": {
          "type": "text"
         }
        },
        {
         "name": "scope",
         "title": "Indicative scope",
         "type": "array",
         "of": {
          "type": "object",
          "name": "v4_openCalls_round_calls_scope",
          "fields": [
           {
            "name": "title",
            "title": "Title",
            "type": "string"
           },
           {
            "name": "text",
            "title": "Text",
            "type": "text"
           },
           {
            "name": "subItems",
            "title": "Sub-points",
            "type": "array",
            "of": {
             "type": "object",
             "name": "v4_openCalls_round_calls_scope_subItems",
             "fields": [
              {
               "name": "title",
               "title": "Title",
               "type": "string"
              },
              {
               "name": "text",
               "title": "Text",
               "type": "text"
              }
             ]
            }
           }
          ]
         }
        },
        {
         "name": "scopeOutro",
         "title": "After the scope",
         "type": "array",
         "of": {
          "type": "text"
         }
        },
        {
         "name": "delivIntro",
         "title": "Before the deliverables",
         "type": "array",
         "of": {
          "type": "text"
         }
        },
        {
         "name": "deliverables",
         "title": "Deliverables",
         "type": "array",
         "of": {
          "type": "text"
         }
        },
        {
         "name": "delivOutro",
         "title": "After the deliverables",
         "type": "array",
         "of": {
          "type": "text"
         }
        },
        {
         "name": "expertiseIntro",
         "title": "Before the expertise",
         "type": "array",
         "of": {
          "type": "text"
         }
        },
        {
         "name": "expertise",
         "title": "Expertise sought",
         "type": "array",
         "of": {
          "type": "string"
         }
        },
        {
         "name": "expertiseOutro",
         "title": "After the expertise",
         "type": "array",
         "of": {
          "type": "text"
         }
        },
        {
         "name": "doc",
         "title": "Call document (PDF)",
         "type": "object",
         "fields": [
          {
           "name": "file",
           "title": "File (PDF)",
           "type": "file"
          },
          {
           "name": "pages",
           "title": "Pages",
           "type": "number"
          },
          {
           "name": "kb",
           "title": "Size (KB)",
           "type": "number"
          }
         ]
        },
        {
         "name": "leadNote",
         "title": "Note when there is no lead yet",
         "type": "string"
        },
        {
         "name": "eoiIntro",
         "title": "Before the EOI points",
         "type": "array",
         "of": {
          "type": "string"
         }
        },
        {
         "name": "eoi",
         "title": "What the EOI should set out",
         "type": "array",
         "of": {
          "type": "text"
         }
        },
        {
         "name": "openTopic",
         "title": "Open topic (no fixed theme)",
         "type": "boolean"
        },
        {
         "name": "deadline",
         "title": "Last date",
         "type": "string",
         "description": "This call’s own last date (otherwise the round’s applies), e.g. 2027-01-31"
        },
        {
         "name": "status",
         "title": "Open or closed",
         "type": "string",
         "description": "“closed” closes the call now, “open” keeps it open; empty follows the dates",
         "options": [
          "open",
          "closed"
         ]
        },
        {
         "name": "monthsLabel",
         "title": "Length of stay",
         "type": "string",
         "description": "e.g. 3 to 12 months"
        }
       ]
      }
     }
    ]
   }
  ]
 }
];
