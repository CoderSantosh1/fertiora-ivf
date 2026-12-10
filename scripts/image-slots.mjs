// Every image the website uses. Put your generated image at `file` (inside public/images).
const STYLE =
  "Soft natural daylight, warm cream and travertine tones, muted rose-gold accents, calm luxury fertility clinic aesthetic, photorealistic, shallow depth of field, no text, no logos, no watermarks.";

const banner = (page, subject) => ({
  file: `${page}/banner.webp`, w: 1920, h: 640,
  prompt: `Wide panoramic banner. ${subject} Leave the left 45% calm and uncluttered for headline text. ${STYLE}`,
});

export const slots = [
  // ---- HOME ----
  { file: "home/hero-bg.webp", w: 1300, h: 1125, exists: true, prompt: "(already added)" },
  { file: "home/hero-orchid.webp", w: 440, h: 305, exists: true, prompt: "(already added)" },
  { file: "home/process-bg.webp", w: 1920, h: 900, prompt: `Wide serene clinic interior with reeded glass panels, arched doorways and soft plants, empty of people, space for cards over it. ${STYLE}` },
  { file: "home/cta-bg.webp", w: 1920, h: 800, prompt: `Wide dreamy image of white orchids and soft golden light on travertine stone, large empty area on the left. ${STYLE}` },
  { file: "about/about-scene.webp", w: 1070, h: 1125, exists: true, prompt: "(already added)" },

  // ---- BANNERS (one per section) ----
  banner("about", "A bright arched courtyard of a modern fertility sanctuary with olive trees and plants."),
  banner("doctors", "A friendly female fertility doctor in a white coat speaking with a couple in a bright consultation room."),
  banner("locations", "Exterior of an elegant cream-stone clinic building with arches, greenery and golden hour light."),
  banner("treatments", "A modern embryology laboratory with microscope, soft light and glass, clean and hopeful."),
  banner("services", "A warm clinic reception and consultation lounge with plants, arches and natural wood."),
  banner("resources", "Open notebook, cup of tea, orchid and soft window light on a travertine desk."),
  banner("blog", "A cozy reading nook with books, a plant and a window with sheer curtains."),
  banner("contact", "A welcoming clinic front desk with a smiling receptionist, orchids and arched glass doors."),

  // ---- TREATMENTS (portrait cards) ----
  ...[
    ["ivf", "A smiling couple holding hands, soft hopeful mood, bright home setting."],
    ["iui", "A woman resting calmly in a bright consultation room with a doctor beside her."],
    ["icsi", "Close-up of a scientist at a microscope in a clean embryology lab."],
    ["egg-freezing", "A confident woman in her 30s smiling by a sunlit window, looking to the future."],
    ["embryo-freezing", "Abstract delicate crystal-clear ice and soft light with a hint of a tiny glowing sphere."],
  ].map(([s, d]) => ({ file: `treatments/${s}.webp`, w: 1000, h: 1250, prompt: `Portrait 4:5. ${d} ${STYLE}` })),

  // ---- SERVICES (portrait cards) ----
  ...[
    ["assessment", "A doctor reviewing an ultrasound screen with a patient, warm and reassuring."],
    ["testing", "Gloved hands holding lab sample tubes in a clean bright lab."],
    ["consultation", "A woman and a doctor in a friendly one-to-one conversation with tea on the table."],
    ["donor-programs", "Two pairs of hands gently holding together, soft light, symbolising a gift of life."],
  ].map(([s, d]) => ({ file: `services/${s}.webp`, w: 1000, h: 1250, prompt: `Portrait 4:5. ${d} ${STYLE}` })),

  // ---- DOCTORS (portrait) ----
  ...[
    "Portrait of a warm confident female doctor in her late 50s, white coat, stethoscope, bright clinic background.",
    "Portrait of a kind male South-Asian fertility specialist in his 40s, white coat, bright clinic background.",
    "Portrait of a female embryologist in a lab coat with a microscope softly blurred behind her.",
    "Portrait of a female reproductive surgeon in teal scrubs, friendly smile, bright clinic corridor.",
  ].map((d, i) => ({ file: `doctors/doctor-${i + 1}.webp`, w: 800, h: 1000, prompt: `Portrait 4:5. ${d} ${STYLE}` })),

  // ---- LOCATIONS ----
  ...[
    "Elegant flagship fertility clinic interior lobby with arches, travertine and orchids.",
    "A garden courtyard clinic entrance with olive trees and warm stone walls.",
    "A riverside modern clinic building with glass and soft evening light.",
  ].map((d, i) => ({ file: `locations/location-${i + 1}.webp`, w: 1200, h: 800, prompt: `Landscape 3:2. ${d} ${STYLE}` })),

  // ---- RESOURCES ----
  { file: "resources/process.webp", w: 1000, h: 1250, prompt: `Portrait 4:5. A couple walking together along a bright path through a garden, seen from behind, hopeful. ${STYLE}` },
  { file: "resources/success.webp", w: 1000, h: 1250, prompt: `Portrait 4:5. A happy mother holding her newborn baby by a sunlit window. ${STYLE}` },
  { file: "resources/faq.webp", w: 1000, h: 1250, prompt: `Portrait 4:5. A friendly nurse welcoming a patient with a warm smile in a bright clinic. ${STYLE}` },
  ...[1, 2, 3, 4, 5, 6].map((n) => ({ file: `testimonials/t${n}.webp`, w: 600, h: 600, prompt: `Square 1:1 warm natural portrait of a happy ${["couple with baby", "woman", "same-sex male couple with baby", "woman smiling", "couple holding a newborn", "woman with a toddler"][n - 1]}, bright home. ${STYLE}` })),

  // ---- BLOG ----
  ...[
    ["what-to-expect-first-ivf-cycle", "A calm woman talking with her doctor, notes and tea on the table."],
    ["egg-freezing-when-to-start", "A woman looking out a sunny window, thoughtful and hopeful."],
    ["nutrition-for-fertility", "A bright flat-lay of healthy Mediterranean food, leafy greens, nuts and fruit on travertine."],
    ["understanding-male-fertility", "A man and his partner sitting together in a bright consultation room."],
    ["emotional-wellbeing-during-treatment", "A person doing gentle yoga or meditation in a sunlit room with plants."],
    ["frozen-embryo-transfer-explained", "Soft abstract icy crystals with warm golden light, clean and hopeful."],
  ].map(([s, d]) => ({ file: `blog/${s}.webp`, w: 1200, h: 800, prompt: `Landscape 3:2. ${d} ${STYLE}` })),

  // ---- CONTACT ----
  { file: "contact/contact.webp", w: 1000, h: 1250, prompt: `Portrait 4:5. Inviting clinic reception with white orchids and arched window, no people. ${STYLE}` },
];
