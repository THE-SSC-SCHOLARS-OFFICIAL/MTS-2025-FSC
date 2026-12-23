/* ===== SSC MTS 2025 HUB settings ===== */
window.HUB_CONFIG = {
  brand: "THE SSC SCHOLARS OFFICIAL",
  year: "2026",

  /* data/index.js + data/mocks/<code>.js + data/chap/<code>.js are made by tools/build_data.py.
     Change dataVersion (1 -> 2 -> 3) whenever you rebuild the data, so browsers drop the old cached copy. */
  dataDir: "data",
  dataVersion: "1",

  /* Timing, marking and section order come from the JSON itself. These are only fall-backs. */
  defaults: { correct: 1, negative: 0.25, sectionSeconds: 900 },

  /* subject keys used everywhere (sectionals + chapterwise subjects) */
  sections: {
  "MATH_AND_REASONING": {
    "name": "Maths and Reasoning",
    "short": "Maths + Reasoning",
    "letter": "M",
    "sub": "Maths and Reasoning"
  },
  "ENGLISH_AND_GK": {
    "name": "English and GK",
    "short": "English + GK",
    "letter": "E",
    "sub": "English and GK"
  }
},
  subjectOrder: ["MATH_AND_REASONING", "ENGLISH_AND_GK"],

  /* "mode" of a test (storage / test.html ?m=):  full = full mock | sec = sectional cut from a mock | chap = chapter part */
  chapMarks: 2,            /* marks per question in chapter tests (from the JSON: +2 / -0.5) */
  years: ["2026"]
};
