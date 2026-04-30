import { homeServiceShowcases } from './homeServiceShowcases.js'

const portfolioOnlyShowcases = [
  // {
  //   id: 'real-estate',
  //   label: 'Real Estate',
  //   cover: '/assets/img/gallery/8.png',
  //   eyebrow: 'Real Estate Photo Editing',
  //   title: 'Real estate image enhancement that helps listings feel brighter, cleaner, and more inviting.',
  //   description: 'Made for property photographers who need consistent delivery across interiors, exteriors, and listing-ready edits.',
  //   includes: ['HDR Blending', 'Flambient Editing', 'Sky Replacement', 'Window Pull', 'Exposure Correction', 'Object Removal'],
  //   samples: [
  //     {
  //       name: 'Interior Balance',
  //       before: '/assets/img/gallery/2.png',
  //       after: '/assets/img/portfolio/img03.png',
  //       detail: '/assets/img/portfolio/img03.png',
  //     },
  //     {
  //       name: 'Exterior Finish',
  //       before: '/assets/img/gallery/8.png',
  //       after: '/assets/img/portfolio/img02.png',
  //       detail: '/assets/img/portfolio/img02.png',
  //     },
  //   ],
  // },
  // {
  //   id: 'video-editing',
  //   label: 'Video Editing',
  //   cover: '/assets/img/home/img1.png',
  //   eyebrow: 'Video Editing Services',
  //   title: 'Clean, engaging video editing built for highlight reels, social content, and client delivery.',
  //   description: 'We support creators and studios with polished video finishing that improves flow, sound, and visual consistency.',
  //   includes: ['Audio Leveling', 'Color Correction', 'Stabilization', 'Music Addition', 'Transitions', 'Highlight Videos'],
  //   samples: [
  //     {
  //       name: 'Highlight Cut',
  //       before: '/assets/img/gallery/7.png',
  //       after: '/assets/img/portfolio/img02.png',
  //       detail: '/assets/img/portfolio/img02.png',
  //     },
  //     {
  //       name: 'Color Finish',
  //       before: '/assets/img/gallery/3.png',
  //       after: '/assets/img/portfolio/img03.png',
  //       detail: '/assets/img/portfolio/img03.png',
  //     },
  //   ],
  // },
]

export const serviceShowcases = [
  ...homeServiceShowcases.map((service) => ({
    ...service,
    includes: [...service.includes],
    samples: service.samples.map((sample) => ({ ...sample })),
  })),
  ...portfolioOnlyShowcases,
]

export function getServiceById(serviceId) {
  return serviceShowcases.find((service) => service.id === serviceId)
}
