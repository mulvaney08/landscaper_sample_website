export type NavLink = {
  href: string;
  label: string;
};

export type ServiceItem = {
  title: string;
  slug: string;
  summary: string;
  detail: string;
  bestFor: string;
  typicalProblems: string[];
  quoteCtaLabel: string;
};

export type ServiceCategory = {
  id: string;
  title: string;
  intro: string;
  serviceSlugs: string[];
  faqs: { question: string; answer: string }[];
};

export type TestimonialItem = {
  name: string;
  area: string;
  tag: string;
  quote: string;
  problem: string;
  solution: string;
  outcome: string;
};

export type FAQItem = {
  question: string;
  answer: string;
};

export type PageSeo = {
  title: string;
  description: string;
  canonical: string;
  openGraphTitle: string;
  openGraphDescription: string;
};

export const siteConfig = {
  businessProfile: {
    name: 'Greenline Landscapes',
    tagline: 'Garden Design, Patios & Landscaping Services in Dublin',
    phoneDisplay: '(01) 555 0198 (Demo)',
    phoneHref: 'tel:+35315550198',
    email: 'hello@greenline-demo.example',
    serviceArea: {
      label: 'Dublin and surrounding areas',
      summary:
        'Greenline Landscapes delivers design-led landscaping services across Dublin, from compact urban gardens to large family outdoor spaces.',
      extended:
        'We regularly work across Dublin 1-24 and nearby areas including Malahide, Blackrock, Tallaght, Swords, Lucan, and Dundrum. Contact us with your location to confirm visit availability.',
      areas: ['Dublin City Centre', 'Ranelagh', 'Malahide', 'Blackrock', 'Tallaght', 'Dundrum', 'Swords', 'Lucan']
    },
    openingHours: ['Mon-Fri: 8:00-18:00', 'Sat: 9:00-15:00', 'Sun: Closed'],
    services: [
      {
        title: 'Garden Design',
        slug: 'garden-design',
        summary:
          'Concept-led garden design for homeowners who want a practical, beautiful outdoor space tailored to daily life.',
        detail:
          'We plan layout, circulation, planting zones, and hardscape finishes so the finished garden feels cohesive and easy to maintain.',
        bestFor: 'New homeowners, period home upgrades, and families redesigning underused gardens.',
        typicalProblems: ['No clear layout', 'Poor flow between patio and lawn', 'Garden feels disconnected from the home'],
        quoteCtaLabel: 'Book a Garden Design Consultation'
      },
      {
        title: 'Patios & Paving',
        slug: 'patios-paving',
        summary:
          'Durable patios and paving installations that improve outdoor living space, access, and long-term curb appeal.',
        detail:
          'From porcelain terraces to natural stone pathways, we install surfaces with accurate falls, clean edging, and refined finishing.',
        bestFor: 'Outdoor dining areas, family seating zones, and front-garden approach upgrades.',
        typicalProblems: ['Worn paving', 'Uneven levels', 'Poor drainage around patio areas'],
        quoteCtaLabel: 'Get a Patio & Paving Quote'
      },
      {
        title: 'Artificial Grass Installation',
        slug: 'artificial-grass',
        summary:
          'Premium artificial grass systems with proper base preparation for a realistic finish and all-season usability.',
        detail:
          'Our installations focus on drainage, seam quality, edge detailing, and right-pile selection for each garden use case.',
        bestFor: 'Low-maintenance family gardens, shaded lawns, and high-traffic play areas.',
        typicalProblems: ['Patchy lawn all year', 'Heavy wear from pets and play', 'Constant mowing in difficult spaces'],
        quoteCtaLabel: 'Request an Artificial Grass Quote'
      },
      {
        title: 'Fencing',
        slug: 'fencing',
        summary:
          'Strong, attractive fencing solutions that improve privacy, define boundaries, and complete garden design schemes.',
        detail:
          'We install timber fence lines, decorative screens, and gate solutions with a focus on durability and clean alignment.',
        bestFor: 'Privacy upgrades, boundary replacement, and gardens exposed to wind.',
        typicalProblems: ['Leaning or damaged fence runs', 'Lack of privacy', 'Mismatched materials after previous repairs'],
        quoteCtaLabel: 'Get a Fencing Quote'
      },
      {
        title: 'Planting & Soft Landscaping',
        slug: 'planting-soft-landscaping',
        summary:
          'Soft landscaping and planting plans that bring texture, seasonal colour, and structure into garden spaces.',
        detail:
          'We choose planting palettes and bed layouts that match the site conditions and desired garden style with year-round intent.',
        bestFor: 'New-build gardens, tired borders, and outdoor spaces needing warmth and character.',
        typicalProblems: ['Sparse planting', 'Unbalanced bed design', 'Lack of seasonal interest'],
        quoteCtaLabel: 'Plan My Planting Scheme'
      },
      {
        title: 'Lawn Care & Garden Maintenance',
        slug: 'lawn-care-maintenance',
        summary:
          'Routine lawn care and maintenance plans to keep gardens healthy, tidy, and presentation-ready throughout the year.',
        detail:
          'Our maintenance work covers pruning, bed care, lawn treatment, seasonal resets, and practical upkeep scheduling.',
        bestFor: 'Busy homeowners and landlords who want consistent garden standards without stress.',
        typicalProblems: ['Overgrown beds', 'Inconsistent lawn quality', 'No structured maintenance plan'],
        quoteCtaLabel: 'Set Up a Maintenance Plan'
      },
      {
        title: 'Full Garden Transformations',
        slug: 'full-garden-transformations',
        summary:
          'Complete design-and-build transformations combining hard and soft landscaping into one coordinated project.',
        detail:
          'We manage the full sequence from design to install so every stage aligns with the final garden vision and budget priorities.',
        bestFor: 'End-to-end garden renovations and major property upgrades.',
        typicalProblems: ['Outdated layout', 'Multiple issues across surfaces and planting', 'Need one team for complete delivery'],
        quoteCtaLabel: 'Start My Full Garden Transformation'
      }
    ] as ServiceItem[],
    serviceCategories: [
      {
        id: 'garden-design',
        title: 'Garden Design',
        intro:
          'Design-first planning that turns disconnected outdoor areas into balanced spaces for relaxing, hosting, and everyday use.',
        serviceSlugs: ['garden-design'],
        faqs: [
          {
            question: 'Can you design gardens for compact Dublin city spaces?',
            answer: 'Yes. We design for small courtyards, terraced gardens, and larger suburban plots with practical layouts.'
          }
        ]
      },
      {
        id: 'patios-paving',
        title: 'Patios & Paving',
        intro:
          'Surface design and installation focused on durability, drainage, and a polished finish that complements your property style.',
        serviceSlugs: ['patios-paving'],
        faqs: [
          {
            question: 'Do you install porcelain and natural stone patios?',
            answer: 'Yes. We can advise on material suitability and install both options with proper base preparation.'
          }
        ]
      },
      {
        id: 'artificial-grass',
        title: 'Artificial Grass',
        intro: 'Low-maintenance lawn alternatives for year-round greenery and cleaner, easier day-to-day garden use.',
        serviceSlugs: ['artificial-grass'],
        faqs: [
          {
            question: 'Will artificial grass work in shaded or damp gardens?',
            answer: 'Yes, when installed with the correct base build-up and drainage strategy for your site conditions.'
          }
        ]
      },
      {
        id: 'fencing',
        title: 'Fencing',
        intro: 'Boundary and privacy upgrades that improve both function and overall garden presentation.',
        serviceSlugs: ['fencing'],
        faqs: [
          {
            question: 'Can you replace existing damaged fence lines?',
            answer: 'Yes. We handle fence removal, reset lines, and complete replacement runs including gates where required.'
          }
        ]
      },
      {
        id: 'planting-soft-landscaping',
        title: 'Planting & Soft Landscaping',
        intro: 'Planting schemes that add texture, colour, structure, and long-term visual character.',
        serviceSlugs: ['planting-soft-landscaping'],
        faqs: [
          {
            question: 'Do you help choose low-maintenance planting options?',
            answer: 'Yes. We match planting choices to your style preference, upkeep level, and garden orientation.'
          }
        ]
      },
      {
        id: 'lawn-care-maintenance',
        title: 'Lawn Care & Maintenance',
        intro: 'Ongoing care plans that keep gardens clean, healthy, and ready for seasonal use.',
        serviceSlugs: ['lawn-care-maintenance'],
        faqs: [
          {
            question: 'Can maintenance be booked as seasonal visits?',
            answer: 'Yes. We offer routine care scheduling and one-off reset visits based on your needs.'
          }
        ]
      },
      {
        id: 'full-garden-transformations',
        title: 'Full Garden Transformations',
        intro: 'Complete redesign and build projects for homeowners who want a total outdoor upgrade.',
        serviceSlugs: ['full-garden-transformations'],
        faqs: [
          {
            question: 'Do you manage both hard and soft landscaping in one project?',
            answer: 'Yes. We deliver integrated projects covering design, surfaces, structures, and planting.'
          }
        ]
      }
    ] as ServiceCategory[],
    trustMetrics: [
      { label: 'Projects Completed', value: '250+', note: 'Across Dublin homes and investment properties (demo)' },
      { label: 'Service Coverage', value: 'Dublin 1-24', note: 'City-wide and surrounding areas' },
      { label: 'Project Focus', value: 'Design + Build', note: 'From concept planning to final planting' },
      { label: 'Response Time', value: 'Fast Quotes', note: 'Most quote enquiries answered within one business day' }
    ],
    audienceSegments: [
      {
        title: 'Family Garden Upgrades',
        text: 'Create cleaner, safer outdoor spaces with better seating, durable surfaces, and practical planting.',
        highlights: ['Patio zones for hosting', 'Low-maintenance lawn options', 'Privacy and boundary improvements']
      },
      {
        title: 'Property Presentation Improvements',
        text: 'Boost visual appeal and functionality for resale preparation, rental properties, or long-term home value.',
        highlights: ['Front and rear garden redesigns', 'Boundary and paving upgrades', 'Consistent maintenance plans']
      }
    ],
    evSpotlight: {
      title: 'Garden Design Dublin',
      text:
        'Looking for a landscaper in Dublin who can combine layout planning, planting, and premium finishes? Our design-led approach aligns the entire garden around how you want to live outside.',
      bullets: ['Lifestyle-led space planning', 'Material and finish guidance', 'Design continuity from house to garden']
    },
    testimonials: [
      {
        name: 'Emma & Conor D.',
        area: 'Ranelagh',
        tag: 'Garden Redesign',
        quote:
          'The team transformed a narrow, awkward garden into a calm space we use every evening. The design felt considered from start to finish.',
        problem: 'A tight layout with no usable seating and patchy planting.',
        solution: 'New zoned design with paving, layered beds, and integrated seating.',
        outcome: 'A functional outdoor living space that feels wider and easier to enjoy.'
      },
      {
        name: 'Fiona L.',
        area: 'Malahide',
        tag: 'Patio',
        quote:
          'Our old slabs were uneven and dated. The new patio completely changed the feel of the garden and the finish quality is excellent.',
        problem: 'Uneven paving and poor drainage around the old patio.',
        solution: 'Regraded base and porcelain patio installation with clean edging.',
        outcome: 'Stable, modern outdoor dining area with better drainage.'
      },
      {
        name: 'James P.',
        area: 'Lucan',
        tag: 'Artificial Grass',
        quote:
          'With two kids and a dog, this was the perfect upgrade. It looks natural and the garden now stays usable all year.',
        problem: 'Mud, worn lawn patches, and constant upkeep.',
        solution: 'Premium artificial grass install with drainage base and secure joins.',
        outcome: 'Clean, durable lawn area requiring minimal maintenance.'
      },
      {
        name: 'Niamh K.',
        area: 'Blackrock',
        tag: 'Fencing',
        quote:
          'The new fence line gave us privacy and made the whole garden feel finished. Communication was clear and professional throughout.',
        problem: 'Damaged, uneven boundary fencing with low privacy.',
        solution: 'Full fence replacement with upgraded height and gate alignment.',
        outcome: 'Private, tidy boundary that complements the new planting.'
      },
      {
        name: 'Aoife & Mark S.',
        area: 'Dundrum',
        tag: 'Planting',
        quote:
          'We wanted a softer, greener look and they created exactly that. The planting palette works beautifully across the seasons.',
        problem: 'Sparse borders and no visual cohesion across the garden.',
        solution: 'Structured soft-landscaping plan with layered planting.',
        outcome: 'A warmer, more established garden character with year-round interest.'
      },
      {
        name: 'Brian T.',
        area: 'Swords',
        tag: 'Maintenance',
        quote:
          'Their maintenance plan keeps the garden consistently sharp without us having to manage it ourselves.',
        problem: 'Garden standards dropped due to limited time for upkeep.',
        solution: 'Scheduled lawn and maintenance programme.',
        outcome: 'Reliable presentation and healthier lawn condition through the year.'
      }
    ] as TestimonialItem[],
    aboutCopy: {
      overview:
        'Greenline Landscapes is a Dublin landscaping company focused on design-led outdoor transformations. We help homeowners create gardens that feel calm, practical, and built to last.',
      experience:
        'Our projects combine layout planning, hard landscaping, and planting so every element works as one finished environment. Clients value our clear process, material guidance, and attention to detail on site.',
      values: [
        {
          title: 'Design With Purpose',
          text: 'Every layout is planned around movement, use, and how the space feels in daily life.'
        },
        {
          title: 'Craftsmanship in Every Layer',
          text: 'From base preparation to final planting details, we prioritise long-term quality.'
        },
        {
          title: 'Client Experience That Feels Easy',
          text: 'You get clear communication, practical timelines, and a tidy, respectful site process.'
        }
      ],
      localWhyTitle: 'Why local landscaping expertise matters in Dublin',
      standards: [
        'Material recommendations matched to weather exposure and usage',
        'Consistent workmanship standards across paving, fencing, and planting',
        'Clear handover guidance for maintenance and aftercare'
      ],
      expectations: [
        'Structured quote and design conversation upfront',
        'Transparent project stages and timeline updates',
        'A polished finished garden with practical long-term usability'
      ]
    },
    ctaLabels: {
      requestQuote: 'Request a Landscape Quote',
      getQuote: 'Get My Quote',
      getFastQuote: 'Request a Consultation Quote',
      callNow: 'Call the Greenline Team',
      emergencyCallNow: 'Call for Garden Advice',
      emailUs: 'Email the Team',
      viewAllServices: 'Explore All Services',
      viewAllTestimonials: 'Read all testimonials',
      getInTouch: 'Start Your Project',
      startQuoteRequest: 'Start Your Quote Request',
      callForAdvice: 'Call for Design Advice',
      readTestimonials: 'Read Testimonials'
    },
    seoMetadata: {
      siteUrl: 'https://greenline-demo.example',
      locale: 'en_IE',
      schemaBusinessType: 'Landscaper',
      defaultTitle: 'Greenline Landscapes Dublin | Landscaper Dublin & Garden Design',
      titleTemplate: '%s | Greenline Landscapes',
      defaultDescription:
        'Greenline Landscapes is a landscaper Dublin homeowners trust for garden design Dublin, patios and paving Dublin, planting, fencing, artificial grass, and garden maintenance Dublin.',
      openGraphDescription:
        'Design-conscious landscaping services in Dublin, including garden redesign, patios, planting, fencing, and full garden transformations.',
      twitterDescription:
        'Landscaper Dublin demo website focused on garden design Dublin, patios and paving Dublin, and garden maintenance Dublin.',
      pages: {
        home: {
          title: 'Landscaper Dublin for Design-Led Garden Transformations',
          description:
            'Looking for a landscaper in Dublin? Greenline Landscapes provides garden design Dublin, patios and paving Dublin, artificial grass, fencing, planting, and maintenance.',
          canonical: '/',
          openGraphTitle: 'Greenline Landscapes | Landscaper Dublin',
          openGraphDescription:
            'Garden design and landscaping services across Dublin with premium finishes and practical outdoor transformation.'
        },
        services: {
          title: 'Landscaping Services Dublin | Garden Design, Patios, Fencing & Maintenance',
          description:
            'Explore Greenline Landscapes services in Dublin: garden design, patios and paving, artificial grass, fencing, planting, maintenance, and full garden transformations.',
          canonical: '/services',
          openGraphTitle: 'Landscaping Services Dublin | Greenline Landscapes',
          openGraphDescription:
            'Outcome-led landscaping services for Dublin homeowners seeking high-quality outdoor upgrades.'
        },
        about: {
          title: 'About Greenline Landscapes | Craftsmanship-Led Landscaper Dublin',
          description:
            'Learn about Greenline Landscapes, a Dublin landscaping team focused on thoughtful design, quality materials, and polished project delivery.',
          canonical: '/about',
          openGraphTitle: 'About Greenline Landscapes Dublin',
          openGraphDescription:
            'Meet the landscaping team behind design-conscious garden transformations across Dublin.'
        },
        testimonials: {
          title: 'Landscaping Testimonials Dublin (Sample Project Stories)',
          description:
            'Browse demo landscaping testimonials for Dublin projects including patio upgrades, fencing, planting plans, and full garden redesigns.',
          canonical: '/testimonials',
          openGraphTitle: 'Greenline Landscapes Testimonials (Demo)',
          openGraphDescription:
            'Project-focused sample testimonials showing garden transformation outcomes in Dublin.'
        },
        contact: {
          title: 'Contact Greenline Landscapes Dublin | Request a Garden Quote',
          description:
            'Contact Greenline Landscapes for landscaper Dublin quote requests covering garden design, patios and paving Dublin, and garden maintenance Dublin.',
          canonical: '/contact',
          openGraphTitle: 'Contact Greenline Landscapes Dublin',
          openGraphDescription:
            'Request a landscaping quote, discuss your project vision, or call Greenline Landscapes today.'
        }
      } as Record<string, PageSeo>
    }
  },
  navigationLinks: [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Services' },
    { href: '/about', label: 'About' },
    { href: '/testimonials', label: 'Testimonials' },
    { href: '/contact', label: 'Contact' }
  ] as NavLink[],
  whyChooseUs: [
    'Design-conscious planning that connects aesthetics with practical use.',
    'Premium materials and careful installation standards across every project stage.',
    'Clear communication from first consultation to final garden handover.',
    'Local Dublin knowledge for planting, weather resilience, and long-term performance.'
  ],
  processSteps: [
    {
      title: 'Discovery Visit',
      text: 'We review your space, listen to priorities, and define the scope for your project direction and budget.'
    },
    {
      title: 'Design & Specification',
      text: 'Layouts, material options, and planting ideas are shaped into a practical plan with clear outcomes.'
    },
    {
      title: 'Build & Landscape Delivery',
      text: 'Our team completes hard and soft landscaping works with tidy site management and quality control.'
    },
    {
      title: 'Finishing & Handover',
      text: 'Final detailing, walkthrough, and maintenance guidance ensure your garden is ready to enjoy.'
    }
  ],
  testimonialOutcomes: [
    'Outdoor spaces redesigned for real daily use.',
    'Higher curb appeal and stronger property presentation.',
    'Lower maintenance workload through better planning.',
    'More privacy, flow, and comfort for family life.'
  ],
  contactFlowSteps: [
    'We review your message, location, and project goals.',
    'You receive a follow-up call or email to discuss scope.',
    'We arrange a suitable visit window for design or quoting.',
    'You receive a clear proposal and next-step timeline.'
  ],
  faqs: {
    home: [
      {
        question: 'Do you provide landscaping services across all Dublin areas?',
        answer:
          'Yes. Greenline Landscapes covers Dublin and nearby locations. Share your Eircode or area and we will confirm availability quickly.'
      },
      {
        question: 'Can you combine garden design and installation in one project?',
        answer:
          'Yes. We provide design-led projects that include planning, hard landscaping, planting, and final finishing.'
      },
      {
        question: 'Is this website using real customer reviews?',
        answer:
          'No. Testimonials on this demo website are sample content for portfolio and development use.'
      }
    ] as FAQItem[],
    services: [
      {
        question: 'What service is best if I need a full garden upgrade?',
        answer:
          'Choose Full Garden Transformations in your enquiry and include your priorities. We will advise on the best project pathway.'
      },
      {
        question: 'Do you offer both one-off landscaping and ongoing maintenance?',
        answer:
          'Yes. We support complete build projects and ongoing lawn care and garden maintenance plans.'
      },
      {
        question: 'Can I request only patio and paving work?',
        answer: 'Yes. Patios and paving can be delivered as standalone projects or part of a full redesign.'
      }
    ] as FAQItem[],
    contact: [
      {
        question: 'What should I include when requesting a landscaping quote?',
        answer:
          'Include your location, preferred services, current garden condition, and your top priorities so we can respond with relevant next steps.'
      },
      {
        question: 'Are the phone number and email on this site real?',
        answer: 'No. This is a demo website and all contact details are placeholders for portfolio use.'
      },
      {
        question: 'How quickly do you respond to quote requests?',
        answer: 'Most enquiries receive a response within one business day.'
      }
    ] as FAQItem[]
  },
  pageContent: {
    footerBlurb: 'Design-led landscaping services for gardens across Dublin and surrounding areas.',
    demoNote: 'Demo website for portfolio and development purposes.',
    home: {
      heroTitle: 'Gardens Designed for Better Outdoor Living',
      heroDescription:
        'Greenline Landscapes creates polished, practical garden spaces across Dublin with thoughtful design, premium materials, and expert landscaping delivery.',
      heroChecklist: ['Garden design and build specialists', 'Patios, planting, fencing, and maintenance', 'Fast quote response for Dublin homeowners'],
      emergencyBanner:
        'Landscaper Dublin: request a quote today for garden design, patios and paving, and maintenance services.',
      servicesTitle: 'Landscaping Services Built Around Outcomes',
      servicesDescription:
        'From layout planning to final planting, each service is shaped around how you want your garden to look and function.',
      safetyTitle: 'Craftsmanship, Materials, and Detail',
      safetyDescription:
        'Our approach balances aesthetics and durability so your garden feels refined now and performs season after season.',
      comparisonTitle: 'Solutions for Different Garden Goals',
      processTitle: 'Our Four-Step Landscaping Process',
      processDescription: 'A clear delivery framework from first concept to finished outdoor space.',
      testimonialsTitle: 'Client Stories (Sample Content)',
      testimonialsDescription: 'Transformation-focused testimonial snapshots in a project-style format.',
      faqTitle: 'Landscaper Dublin FAQs',
      faqDescription: 'Key questions homeowners ask before starting landscaping projects in Dublin.',
      ctaBandTitle: 'Ready to transform your outdoor space?',
      ctaBandText: 'Request your quote today and we will help shape the right plan for your garden.'
    },
    services: {
      pageTitle: 'Landscaping Services for Design-Led Outdoor Upgrades in Dublin',
      pageDescription:
        'Choose from focused landscaping services or full design-and-build projects tailored to your property, style, and maintenance goals.',
      emergencyTitle: 'Planning a project this season?',
      emergencyDescription:
        'Call Greenline Landscapes for quick advice on service fit, budget direction, and next-step planning.',
      categoriesTitle: 'Service Categories',
      categoriesDescription:
        'Explore each category to see ideal project types, expected outcomes, and frequently asked questions.',
      faqTitle: 'Landscaping Services Dublin FAQ',
      faqDescription: 'Answers to common questions about selecting and combining landscaping services.',
      ctaBandTitle: 'Need guidance on the right landscaping package?',
      ctaBandText: 'Tell us what you want from your garden and we will recommend the best route.'
    },
    about: {
      pageTitle: 'A Dublin landscaping company focused on design, detail, and dependable delivery',
      pageDescription:
        'Greenline Landscapes combines creative planning with high standards of workmanship to deliver calm, polished outdoor spaces.',
      standardsTitle: 'Quality Standards in Every Build',
      expectationsTitle: 'What Working With Greenline Feels Like',
      coverageTitle: 'Local Dublin Service Coverage',
      ctaBandTitle: 'Want a landscaping partner that values both design and execution?',
      ctaBandText: 'Start with a quote request and let us shape a plan for your garden transformation.'
    },
    testimonials: {
      pageTitle: 'Project-Style Testimonials and Transformation Stories',
      pageDescription:
        'This page uses sample/demo testimonials presented as project narratives: what the client wanted and what was delivered.',
      demoBanner: 'Demo note: all testimonials on this page are sample content created for portfolio use.',
      outcomesTitle: 'Common Transformation Outcomes',
      urgentHelpTitle: 'Thinking about your own garden project?',
      urgentHelpDescription:
        'Speak with Greenline Landscapes about your garden goals and we will recommend practical next steps.',
      ctaBandTitle: 'Want your own before-and-after result?',
      ctaBandText: 'Request a landscaping quote and we will help map your project from concept to completion.'
    },
    contact: {
      pageTitle: 'Request your landscaping quote and start planning your garden upgrade',
      pageDescription:
        'Use the form to share your project goals, preferred services, and location. For quick advice, call our team directly.',
      emergencyLabel: 'Garden Project Consultation Line (Demo)',
      emergencyDescription:
        'Looking for design guidance on garden layout, patio materials, or transformation scope? Call and we will guide your next step.',
      callCardDescription: 'A direct way to discuss project fit, style direction, and timescales.',
      hoursNote: 'Weekend consultations are available by prior arrangement.',
      flowTitle: 'What happens after you enquire?',
      demoCardTitle: 'Demo Contact Note',
      demoCardBody:
        'This is a demo website. Contact details and enquiries are placeholders for portfolio and development purposes.',
      faqTitle: 'Contacting Greenline Landscapes: FAQ',
      faqDescription: 'Quick answers before submitting your project enquiry.',
      ctaBandTitle: 'Ready to improve your outdoor space this season?',
      ctaBandText: 'Call for design guidance or send your quote request and we will follow up quickly.'
    }
  }
};

export const localServiceDemoConfig = siteConfig;
