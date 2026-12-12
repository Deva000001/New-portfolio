import type { Project } from './types';

export const riderentlinkProject: Project = {
  index: '02',
  slug: 'riderentlink',
  title: 'RideRentLink',
  codeName: 'ANDROID / MOBILITY',
  tagline:
    'Car pooling and rental workflows built natively for Android with live location and verification.',
  oneLiner:
    'Android application for car pooling, driver-assisted rentals, authentication, document verification, live location, and booking management.',
  role: '[CONFIRM: Android Developer]',
  status: 'Built',
  timeframe: '[ADD: RideRentLink timeframe]',
  stack: ['Kotlin', 'Jetpack Compose', 'Firebase Firestore'],
  links: {
    github: '[ADD: RideRentLink GitHub repository URL]',
    demo: '[ADD: RideRentLink demo or Play Store URL]',
  },
  coverImage: {
    src: '[ADD: RideRentLink cover screenshot /images/projects/riderentlink-cover.webp]',
    alt: 'RideRentLink Android application preview',
    width: 1600,
    height: 1000,
    placeholderLabel: 'RideRentLink — Application Screens (16:10)',
  },
  gallery: [
    {
      src: '[ADD: RideRentLink gallery image 1 /images/projects/riderentlink-1.webp]',
      alt: 'RideRentLink car pooling and driver-assisted rental booking flow',
      width: 1600,
      height: 1000,
      placeholderLabel: 'RideRentLink — Booking & Rental Workflows (16:10)',
    },
    {
      src: '[ADD: RideRentLink gallery image 2 /images/projects/riderentlink-2.webp]',
      alt: 'RideRentLink authentication, document verification, and live location screen',
      width: 1600,
      height: 1000,
      placeholderLabel: 'RideRentLink — Verification & Live Location (16:10)',
    },
  ],
  caseStudy: {
    whyBuilt:
      'Shared rides and vehicle rentals involve coordination between drivers, vehicle owners, and riders. I built RideRentLink to explore how a single Android application can bring car pooling and rental workflows together with clear verification and booking state.',
    howItWorks: [
      'The application is built in Kotlin using Jetpack Compose for the user interface and Firebase Firestore as the real-time data store.',
      'Users go through authentication and document verification steps before participating in rides or rentals.',
      'Core flows cover both car pooling trips and driver-assisted rentals, backed by live location tracking and structured booking management.',
    ],
    whatLearning:
      'Building RideRentLink taught me how to model multi-party booking states cleanly in Firestore, structure declarative screens in Jetpack Compose, and handle location and verification steps in an Android lifecycle.',
    whatsNext: '[ADD: future enhancements or reflection on RideRentLink]',
  },
};
