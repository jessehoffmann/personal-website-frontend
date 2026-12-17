import Espresso from '../../static/img/espresso.webp'
import Firefall from '../../static/img/photography/firefall.webp'
import Seattle from '../../static/img/photography/seattle.webp'

export const hero = {
    eyebrow: 'Software Engineering Leader',
    headline: ['Process oriented.', 'Quality focused.'],
    intro: [
        'I’m Jesse, a software engineering lead with experience in the healthcare, electric vehicle, and consumer tech industries. I care about clean systems, smooth delivery, and helping engineers grow.',
        'Away from work, I’m passionate about backpacking and landscape photography, and I love dialing in the perfect pour-over. I believe great work and a full life go hand in hand, and I bring the same intention to both.',
    ],
    summary: '7+ years in engineering · 4 years leading teams',
}

export const exploreLinks = [
    {
        title: 'Experience',
        to: '/experience',
        image: Seattle,
        imagePosition: 'center 52%',
        alt: 'Seattle skyline',
        description:
            'Teams I’ve led, the results, and how I approach leadership.',
        linkLabel: 'See my experience',
    },
    {
        title: 'About',
        to: '/about',
        image: Espresso,
        imagePosition: 'center 32%',
        alt: 'Jesse Thomas Hoffmann holding a glass of espresso',
        description: 'Who I am at work and away from it.',
        linkLabel: 'More about me',
    },
    {
        title: 'Photography',
        to: '/photography',
        image: Firefall,
        imagePosition: 'center 50%',
        alt: 'Horsetail Fall glowing orange in the setting sun in Yosemite',
        description:
            'Photos I’ve taken from Iceland to Yosemite and the Pacific coast.',
        linkLabel: 'View the gallery',
    },
]
