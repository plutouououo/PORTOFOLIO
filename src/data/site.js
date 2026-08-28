/**
 * ============================================================
 * SITE CONFIG — your personal info, bio and social links.
 * This is the main file to edit. Anything marked EDIT ME is
 * placeholder text you should replace with your own words.
 * ============================================================
 */

export const site = {
  name: 'Rahma Putri Anjani',
  tagline: 'Information Technology Student & Web Developer',

  // One-line intro shown under the tagline in the hero
  intro:
    'I turn ideas into clean, functional web applications — from concept to deployment.',

  /**
   * PROFILE PHOTO
   * 1. Drop your photo into  public/profile.jpg
   * 2. Change this to '/profile.jpg'
   * Leave it as null to keep the initials placeholder circle.
   */
  photo: '/profile.jpg',

  // Shown as initials while `photo` is null
  initials: 'RA',

  location: 'Indonesia',

  /**
   * ABOUT ME — EDIT ME
   * Each string becomes its own paragraph.
   */
  bio: [
    'Hi! I am Rahma, an Information Technology student based in Indonesia. I spend most of my time learning how things work on the web — from laying out a clean interface to designing the systems and logic that run behind it.',
    'I am especially interested in how applications are structured: how the frontend, backend, and data all fit together to make something reliable and easy to use. Outside of coursework I like building small side projects to practice new tools and patterns as I pick them up.',
  ],

  /**
   * QUICK FACTS — EDIT ME (shown as a small grid in the About section)
   * `icon` maps to an entry in components/About.jsx → factIcons
   */
  facts: [
    {
      icon: 'education',
      label: 'Education',
      value: 'Information Technology / IT student', // EDIT ME: add your university + year
    },
    { icon: 'location', label: 'Location', value: 'Indonesia' },
    { icon: 'focus', label: 'Focus', value: 'Web Development' },
    {
      icon: 'interests',
      label: 'Interests',
      value: 'UI design, mobile apps, and devOps',
    },
  ],

  /**
   * CONTACT LINKS
   * Anything with `href: null` is hidden automatically — fill it in to show it.
   */
  socials: {
    email: 'anjanirahma0611@gmail.com', // EDIT ME if you prefer another address
    github: 'https://github.com/plutouououo',
    linkedin: 'https://linkedin.com/in/rahmaputrianjani', // EDIT ME: real LinkedIn URL
    instagram: null, // EDIT ME: e.g. 'https://instagram.com/your-username'
    twitter: null, // EDIT ME: e.g. 'https://x.com/your-username'
  },

  // Optional: put your CV at public/resume.pdf and set this to '/resume.pdf'
  resume: null,
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]
