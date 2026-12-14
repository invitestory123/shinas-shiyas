/**
 * wedding-data.js — Customer-facing editable data layer for ivory-waltz
 * Edit this file to update couple names, parents, dates, venue, Islamic verse, schedule, and photos.
 */

window.WEDDING_DATA = {
  couple: {
    bride: "Shafeefa & Hiba",
    groom: "Shinas & Shiyas",
    brideFull: "Fathimath Shafeefa & Hiba",
    groomFull: "Mohammed Shinas & Mohammed Shiyas",
    groomParents:
      "Mr. Abdul Kareem & Mrs. Shajila — Mangadan Parambath House, Manalaya PO, Malappuram",
    brideParents:
      "Mr. Mohammed Shareef & Mrs. Raziya (Kottakkal) · Mr. Bishre & Mrs. Asmabi (Palakkad)",
    familySignoff:
      "With love, the Mangadan Parambath, Cheerangan & Avunhikkad families",
    hashtag: "#ShinasWedsShafeefa · #ShiyasWedsHiba",
    monogram: "S · S & S · H",
  },

  couples: [
    {
      id: "couple-1",
      groomShort: "Shinas",
      brideShort: "Shafeefa",
      groomFull: "Mohammed Shinas",
      brideFull: "Fathimath Shafeefa",
      brideParentsLabel: "Daughter of",
      brideParents: "Mr. Mohammed Shareef & Mrs. Raziya",
      brideAddress: "Cheerangan House, Indianoor, Kottakkal",
      image: "./editable/assets/layer-couple-1.png?v=7",
    },
    {
      id: "couple-2",
      groomShort: "Shiyas",
      brideShort: "Hiba",
      groomFull: "Mohammed Shiyas",
      brideFull: "Hiba",
      brideParentsLabel: "Daughter of",
      brideParents: "Mr. Bishre & Mrs. Asmabi",
      brideAddress: "Avunhikkad House, Marayamangalam PO, Palakkad",
      image: "./editable/assets/layer-couple-2.png?v=7",
    },
  ],

  groomsParents: {
    label: "Parents of the Grooms",
    names: "Mr. Abdul Kareem & Mrs. Shajila",
    address: "Mangadan Parambath House, Manalaya PO, Malappuram",
  },

  wedding: {
    dateISO: "2027-01-17T10:00:00+05:30",
    endDateISO: "2027-01-17T14:00:00+05:30",
    dateLabel: "Sunday, 17th January 2027",
    timeLabel: "Nikah @ 10:00 AM  ·  Reception 11:00 AM – 2:00 PM",
  },

  venue: {
    name: "Zaad Convention Centre",
    address: "Anamangad, Malappuram, Kerala",
    mapsQuery: "Zaad Convention Centre, Anamangad, Kerala",
    mapsDirectUrl: "https://share.google/bdBYLK5AV6ERPZI9I",
  },

  verse: {
    arabic: "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
    text: "With grateful hearts and the blessings of our families, we joyfully invite you to grace the Nikah & reception of our beloved sons.",
  },

  events: [
    {
      name: "Nikah & Reception",
      icon: "heart",
      date: "Sunday, 17th January 2027",
      dayLabel: "Sunday",
      dayNum: "17",
      monthLabel: "January 2027",
      time: "Nikah @ 10:00 AM",
      subTime: "Reception · 11:00 AM – 2:00 PM",
      venue: "Zaad Convention Centre, Anamangad",
      note: "Two sacred unions, one blessed gathering — join us in prayer, warmth, and celebration.",
    },
  ],

  program: [
    { name: "Nikah Ceremony", time: "10:00 AM" },
    { name: "Dua & Blessings", time: "10:45 AM" },
    { name: "Wedding Reception", time: "11:00 AM – 2:00 PM" },
  ],

  sections: {
    events: true,
    venue: true,
    countdown: true,
    music: true,
  },

  music: {
    src: "./editable/assets/bgm.mp3",
    title: "Love Story — ViOLiNiA",
  },

  images: {
    couple: "./editable/assets/layer-couple.png?v=7",
    couple1: "./editable/assets/layer-couple-1.png?v=7",
    couple2: "./editable/assets/layer-couple-2.png?v=7",
    background: "./editable/assets/layer-01-background.png",
    shadows: "./editable/assets/layer-02-shadows.png",
    groom: "",
    bride: "",
    bouquet: "./editable/assets/layer-05-bouquet.png",
    heroComposite: "./editable/assets/hero-composite.jpg?v=7",
  },
};
