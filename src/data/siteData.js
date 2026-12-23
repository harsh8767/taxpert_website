import heroSalon720Avif from '../assets/editorial/opt/hero-salon-720.avif';
import heroSalon1280Avif from '../assets/editorial/opt/hero-salon-1280.avif';
import heroSalon720Webp from '../assets/editorial/opt/hero-salon-720.webp';
import heroSalon1280Webp from '../assets/editorial/opt/hero-salon-1280.webp';

import mahareraArch640Avif from '../assets/editorial/opt/maharera-arch-640.avif';
import mahareraArch1000Avif from '../assets/editorial/opt/maharera-arch-1000.avif';
import mahareraArch640Webp from '../assets/editorial/opt/maharera-arch-640.webp';
import mahareraArch1000Webp from '../assets/editorial/opt/maharera-arch-1000.webp';

import auditStillLife640Avif from '../assets/editorial/opt/audit-still-life-640.avif';
import auditStillLife1000Avif from '../assets/editorial/opt/audit-still-life-1000.avif';
import auditStillLife640Webp from '../assets/editorial/opt/audit-still-life-640.webp';
import auditStillLife1000Webp from '../assets/editorial/opt/audit-still-life-1000.webp';

import advisoryTeam640Avif from '../assets/editorial/opt/advisory-team-640.avif';
import advisoryTeam1000Avif from '../assets/editorial/opt/advisory-team-1000.avif';
import advisoryTeam640Webp from '../assets/editorial/opt/advisory-team-640.webp';
import advisoryTeam1000Webp from '../assets/editorial/opt/advisory-team-1000.webp';

import bankingColonnade640Avif from '../assets/editorial/opt/banking-colonnade-640.avif';
import bankingColonnade1000Avif from '../assets/editorial/opt/banking-colonnade-1000.avif';
import bankingColonnade640Webp from '../assets/editorial/opt/banking-colonnade-640.webp';
import bankingColonnade1000Webp from '../assets/editorial/opt/banking-colonnade-1000.webp';

import gstIndirectTax640Avif from '../assets/editorial/opt/gst-indirect-tax-640.avif';
import gstIndirectTax1000Avif from '../assets/editorial/opt/gst-indirect-tax-1000.avif';
import gstIndirectTax640Webp from '../assets/editorial/opt/gst-indirect-tax-640.webp';
import gstIndirectTax1000Webp from '../assets/editorial/opt/gst-indirect-tax-1000.webp';

import directTaxItr640Avif from '../assets/editorial/opt/direct-tax-itr-640.avif';
import directTaxItr1000Avif from '../assets/editorial/opt/direct-tax-itr-1000.avif';
import directTaxItr640Webp from '../assets/editorial/opt/direct-tax-itr-640.webp';
import directTaxItr1000Webp from '../assets/editorial/opt/direct-tax-itr-1000.webp';

import corporateSecretarial640Avif from '../assets/editorial/opt/corporate-secretarial-640.avif';
import corporateSecretarial1000Avif from '../assets/editorial/opt/corporate-secretarial-1000.avif';
import corporateSecretarial640Webp from '../assets/editorial/opt/corporate-secretarial-640.webp';
import corporateSecretarial1000Webp from '../assets/editorial/opt/corporate-secretarial-1000.webp';

import vikram480Avif from '../assets/editorial/opt/vikram-portrait-480.avif';
import vikram720Avif from '../assets/editorial/opt/vikram-portrait-720.avif';
import vikram480Webp from '../assets/editorial/opt/vikram-portrait-480.webp';
import vikram720Webp from '../assets/editorial/opt/vikram-portrait-720.webp';

import shrikant480Avif from '../assets/editorial/opt/shrikant-portrait-480.avif';
import shrikant720Avif from '../assets/editorial/opt/shrikant-portrait-720.avif';
import shrikant480Webp from '../assets/editorial/opt/shrikant-portrait-480.webp';
import shrikant720Webp from '../assets/editorial/opt/shrikant-portrait-720.webp';

import taxpertsBadgeAvif from '../assets/editorial/opt/taxperts-badge.avif';
import taxpertsBadgeWebp from '../assets/editorial/opt/taxperts-badge.webp';
import taxpertsWordmarkAvif from '../assets/editorial/opt/taxperts-wordmark.avif';
import taxpertsWordmarkWebp from '../assets/editorial/opt/taxperts-wordmark.webp';

export const BRAND_ASSETS = {
  badge: {
    avifSrcSet: taxpertsBadgeAvif,
    webpSrcSet: taxpertsBadgeWebp,
    fallback: taxpertsBadgeWebp,
    width: 256,
    height: 254,
  },
  wordmark: {
    avifSrcSet: taxpertsWordmarkAvif,
    webpSrcSet: taxpertsWordmarkWebp,
    fallback: taxpertsWordmarkWebp,
    width: 360,
    height: 195,
  },
};

export const EDITORIAL_IMAGES = {
  heroSalon: {
    avifSrcSet: `${heroSalon720Avif} 720w, ${heroSalon1280Avif} 1280w`,
    webpSrcSet: `${heroSalon720Webp} 720w, ${heroSalon1280Webp} 1280w`,
    fallback: heroSalon1280Webp,
    width: 1280,
    height: 720,
  },
  mahareraArch: {
    avifSrcSet: `${mahareraArch640Avif} 640w, ${mahareraArch1000Avif} 1000w`,
    webpSrcSet: `${mahareraArch640Webp} 640w, ${mahareraArch1000Webp} 1000w`,
    fallback: mahareraArch1000Webp,
    width: 1000,
    height: 750,
  },
  auditStillLife: {
    avifSrcSet: `${auditStillLife640Avif} 640w, ${auditStillLife1000Avif} 1000w`,
    webpSrcSet: `${auditStillLife640Webp} 640w, ${auditStillLife1000Webp} 1000w`,
    fallback: auditStillLife1000Webp,
    width: 1000,
    height: 750,
  },
  advisoryTeam: {
    avifSrcSet: `${advisoryTeam640Avif} 640w, ${advisoryTeam1000Avif} 1000w`,
    webpSrcSet: `${advisoryTeam640Webp} 640w, ${advisoryTeam1000Webp} 1000w`,
    fallback: advisoryTeam1000Webp,
    width: 1000,
    height: 750,
  },
  bankingColonnade: {
    avifSrcSet: `${bankingColonnade640Avif} 640w, ${bankingColonnade1000Avif} 1000w`,
    webpSrcSet: `${bankingColonnade640Webp} 640w, ${bankingColonnade1000Webp} 1000w`,
    fallback: bankingColonnade1000Webp,
    width: 1000,
    height: 750,
  },
  gstIndirectTax: {
    avifSrcSet: `${gstIndirectTax640Avif} 640w, ${gstIndirectTax1000Avif} 1000w`,
    webpSrcSet: `${gstIndirectTax640Webp} 640w, ${gstIndirectTax1000Webp} 1000w`,
    fallback: gstIndirectTax1000Webp,
    width: 1000,
    height: 750,
  },
  directTaxItr: {
    avifSrcSet: `${directTaxItr640Avif} 640w, ${directTaxItr1000Avif} 1000w`,
    webpSrcSet: `${directTaxItr640Webp} 640w, ${directTaxItr1000Webp} 1000w`,
    fallback: directTaxItr1000Webp,
    width: 1000,
    height: 750,
  },
  corporateSecretarial: {
    avifSrcSet: `${corporateSecretarial640Avif} 640w, ${corporateSecretarial1000Avif} 1000w`,
    webpSrcSet: `${corporateSecretarial640Webp} 640w, ${corporateSecretarial1000Webp} 1000w`,
    fallback: corporateSecretarial1000Webp,
    width: 1000,
    height: 750,
  },
  vikramPortrait: {
    avifSrcSet: `${vikram480Avif} 480w, ${vikram720Avif} 720w`,
    webpSrcSet: `${vikram480Webp} 480w, ${vikram720Webp} 720w`,
    fallback: vikram720Webp,
    width: 720,
    height: 960,
  },
  shrikantPortrait: {
    avifSrcSet: `${shrikant480Avif} 480w, ${shrikant720Avif} 720w`,
    webpSrcSet: `${shrikant480Webp} 480w, ${shrikant720Webp} 720w`,
    fallback: shrikant720Webp,
    width: 720,
    height: 960,
  },
};

export const CONTACT_INFO = {
  firmName: 'TAXPERTS',
  tagline: 'Tax | Audit | Advisory',
  city: 'Pune',
  since: '2010',
  address:
    'Flat No. 3, B-2, S.No. 15/2/1A, Ganesh Complex, Sinhagad Road, Manik Baug, Vadgaon Bk., Pune 411041',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=Flat+No.+3%2C+B-2%2C+S.No.+15%2F2%2F1A%2C+Ganesh+Complex%2C+Sinhagad+Road%2C+Manik+Baug%2C+Vadgaon+Bk.%2C+Pune+411041',
  email: 'acc.vnncopune@gmail.com',
  whatsappNumber: '919028249010',
  phones: [
    { display: '+91 90282 49010', href: 'tel:+919028249010' },
    { display: '+91 83810 68333', href: 'tel:+918381068333' },
  ],
  socials: [
    { label: 'LinkedIn', short: 'in', href: 'https://www.linkedin.com/in/vikram-nalawade-199a78167/' },
    { label: 'Facebook', short: 'f', href: 'https://facebook.com' },
    { label: 'X (Twitter)', short: '𝕏', href: 'https://twitter.com' },
  ],
};

export const HERO_SLIDES = [
  {
    asset: EDITORIAL_IMAGES.heroSalon,
    alt: 'Minimalist sunlit executive boardroom in Pune with Oxford navy velvet chairs and brass lamp',
    eyebrow: 'TAX · AUDIT · BUSINESS ADVISORY',
    line1: 'Clarity in Finance.',
    line2Before: '',
    line2Em: 'Confidence',
    line2After: ' in Every Decision.',
    description:
      'Your trusted partner for taxation, audit, compliance and business advisory — helping individuals, startups and enterprises grow with financial clarity.',
    cta: 'Get Expert Advice Now',
    ctaLink: '/contact',
    secondaryCta: 'Explore All 6 Services',
    secondaryLink: '/services',
    watermark: 'Clarity',
  },
  {
    asset: EDITORIAL_IMAGES.mahareraArch,
    alt: 'Contemporary travertine residential architecture reflecting in a calm twilight pool',
    eyebrow: 'GST · DIRECT TAX · MAHARERA',
    line1: 'Expert Guidance.',
    line2Before: '',
    line2Em: 'Practical',
    line2After: ' Solutions.',
    description:
      'From GST compliance to MahaRERA filings and corporate advisory — TAXPERTS brings domain expertise with a client-first approach to every engagement.',
    cta: 'Book a Consultation',
    ctaLink: '/contact',
    secondaryCta: 'View MahaRERA Desk',
    secondaryLink: '/services/maharera-services',
    watermark: 'Guidance',
  },
  {
    asset: EDITORIAL_IMAGES.bankingColonnade,
    alt: 'Curved sandstone colonnade with brass railings and dramatic daylight shadows',
    eyebrow: 'AUDIT · COMPLIANCE · ADVISORY',
    line1: 'Growth-Focused.',
    line2Before: '',
    line2Em: 'Compliance',
    line2After: '-Driven.',
    description:
      'We combine deep regulatory knowledge with strategic advisory to keep your business compliant, efficient and ready for growth.',
    cta: 'Explore Our Services',
    ctaLink: '/services',
    secondaryCta: 'Book a Consultation',
    secondaryLink: '/contact',
    watermark: 'Growth',
  },
];

export const TICKER_ITEMS = [
  'GST & Indirect Tax',
  'Direct Tax & ITR',
  'MahaRERA Services',
  'Audit & Assurance',
  'Banking & Finance',
  'Corporate Compliance',
  'Business Advisory',
  'Tax Planning',
];

export const STATS = [
  { value: 500, suffix: '+', label: 'Businesses Trust Us', format: false },
  { value: 1200, suffix: '+', label: 'Clients Served', format: true },
  { value: 98, suffix: '%', label: 'Success Rate', format: false },
  { value: 15, suffix: 'Y', label: 'Years of Experience', format: false },
];

export const SECRETARIAL_GROUPS = [
  {
    num: '01',
    title: 'Incorporation & Conversion',
    items: [
      'Incorporation of Private Limited, Public Limited, OPC & Section 8 Companies',
      'Incorporation of LLP',
      'Incorporation of Partnership Firm',
      'Incorporation of Non-Profit Association',
      'Conversion of a Proprietorship, LLP or Partnership Firm into a Private or Public Limited Company and vice versa',
    ],
  },
  {
    num: '02',
    title: 'Statutory Compliance & MCA Filings',
    items: [
      'Company Law and Secretarial Compliance',
      'Filing of Annual Returns with the Ministry of Corporate Affairs (MCA) and related forms',
      'Maintenance of Minutes Books, Statutory Registers and other support services',
      'Compliance relating to Statutory Meetings and Statutory Reports',
    ],
  },
  {
    num: '03',
    title: 'Capital, Shares & Registry',
    items: [
      'Alteration in the name, Authorised & Paid-up Capital and main objects of the company',
      'Issue / allotment of shares and related compliance',
      'Transfer of shares between Indian residents, NRIs and foreign nationals',
      'Change of registered office within the same city, across cities or across states',
    ],
  },
  {
    num: '04',
    title: 'Directors & Meetings',
    items: [
      'Appointment, resignation and remuneration of Directors',
      'Compliance relating to meetings of the Board of Directors, Shareholders and Creditors',
      'Convening of the Annual General Meeting and related reporting',
    ],
  },
  {
    num: '05',
    title: 'Charges, Reports & Restoration',
    items: [
      'Advising on creation, satisfaction and registration of charges',
      "Drafting of Directors' Report, Corporate Governance Report and Annual Report",
      'Restoration of a Company',
    ],
  },
];

export const TEAM_MEMBERS = [
  {
    initials: 'VN',
    photo: EDITORIAL_IMAGES.vikramPortrait,
    name: 'Mr. Vikram Nalawade',
    role: 'Founder & Director',
    credentials: 'MCom, MIFA, CFA',
    bio: 'Core expertise in Direct & Indirect Taxes, Accounting & Audit Compliance.',
  },
  {
    initials: 'SN',
    photo: EDITORIAL_IMAGES.shrikantPortrait,
    name: 'Mr. Shrikant Nalawade',
    role: 'Director',
    credentials: 'MCom, DTL',
    bio: 'Expert in Direct & Indirect Taxes, Accounting & Audit Compliance.',
  },
  {
    initials: 'RG',
    name: 'CA Ritesh C. Gujar',
    role: 'Chartered Accountant',
    credentials: 'ICAI Member, MCom',
    bio: 'Providing versatile finance & audit services across India since 2012.',
  },
  {
    initials: 'NE',
    name: 'CMA Navnath Ethape',
    role: 'Cost Accountant',
    credentials: 'ICMAI Member, MCom',
    bio: '7+ years delivering finance & compliance services across India.',
  },
];

export const FEATURE_EXHIBITIONS = [
  {
    num: '01',
    slug: 'gst-indirect-tax',
    tabIndex: 0,
    title: 'GST & Indirect Tax',
    description:
      'Registration, return filing, reconciliation, assessments, notices and appeals for businesses of all sizes.',
    asset: EDITORIAL_IMAGES.gstIndirectTax,
    alt: 'Brushed-brass balance scale, desk calculator, copper-tied cotton invoice ledgers and Oxford navy fountain pen on sunlit travertine',
    arched: true,
    stagger: false,
  },
  {
    num: '02',
    slug: 'direct-tax-itr',
    tabIndex: 1,
    title: 'Direct Tax & ITR',
    description:
      'Income tax filings, assessments, capital gains, TDS/TCS returns and TRACES rectification support.',
    asset: EDITORIAL_IMAGES.directTaxItr,
    alt: 'Oxford navy leather filing portfolio with copper-tabbed dossiers, reading glasses and warm brass banker lamp beside arched windows',
    arched: false,
    stagger: true,
  },
  {
    num: '03',
    slug: 'maharera-services',
    tabIndex: 2,
    title: 'MahaRERA Services',
    description:
      'Registration, RERA audit, certification, annual filing and ongoing compliance for real estate developers.',
    asset: EDITORIAL_IMAGES.mahareraArch,
    alt: 'Contemporary travertine residential architecture in golden-hour twilight',
    arched: true,
    stagger: false,
  },
  {
    num: '04',
    slug: 'audit-assurance',
    tabIndex: 3,
    title: 'Audit & Assurance',
    description:
      'Statutory, GST, Tax, Bank, Internal, Stock, Co-operative, Management & Forensic audits.',
    asset: EDITORIAL_IMAGES.auditStillLife,
    alt: 'Bound cotton-paper ledger, Oxford navy folio, and brushed copper fountain pen',
    arched: false,
    stagger: false,
  },
  {
    num: '05',
    slug: 'banking-finance',
    tabIndex: 4,
    title: 'Banking & Finance',
    description:
      'Project reports, term loans, working capital, business loans, construction loans & distressed asset financing.',
    asset: EDITORIAL_IMAGES.bankingColonnade,
    alt: 'Sweeping travertine financial colonnade with brass railings and dramatic daylight',
    arched: true,
    stagger: true,
  },
  {
    num: '06',
    slug: 'corporate-secretarial',
    tabIndex: 5,
    title: 'Corporate & Secretarial',
    description:
      "Incorporation, MCA annual filings, share transfers, board governance, Directors' Report & restoration.",
    asset: EDITORIAL_IMAGES.corporateSecretarial,
    alt: 'Sculptural brass embossing seal press, wax seal stamp and linen-bound board minute book in a sunlit walnut boardroom',
    arched: false,
    stagger: false,
  },
];
