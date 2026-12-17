export const timeline = [
    {
        dates: '2021 – Present',
        title: 'Senior Software Engineer, Team Lead · WebPT',
        summary:
            'Lead a team of engineers owning architecture and delivery of core task management systems for EMR.',
    },
    {
        dates: '2019 – 2021',
        title: 'Software Developer · Green Light Labs',
        summary:
            'Sole engineer who built and launched Electrifyze, a white-labeled React learning platform that reached thousands of users in its first year.',
    },
    {
        dates: '2019',
        title: 'Web Developer Intern · Vegvisits',
        summary:
            'Where it started: a remote internship building a React travel booking app for about 1,000 properties, and configuring the AWS EC2 and MySQL servers behind it.',
    },
]

export const caseStudies = [
    {
        id: 'case-1',
        label: 'Delivery',
        result: '99.9%',
        resultLabel: 'service availability',
        title: 'Core EMR task management systems',
        situation:
            'When I took over engineering delivery for the core tasking platform, planning bottlenecks, slow peer reviews, and administrative overhead stretched quarterly planning across two full days.',
        action: 'I lead a team of engineers that owns technical direction, architecture, and biweekly releases for 7 Apollo Server microservices handling 15,000 daily requests. I tightened sprint workflows, brought peer-review turnaround within two hours, and hired near-shore contract engineers to scale delivery.',
        outcome:
            'The services hold 99.9% availability and a 95 Apdex score. Sprint velocity rose 25%, quarterly planning dropped from two days to three hours, and cross-application component delivery is three times faster.',
    },
    {
        id: 'case-2',
        label: 'Architecture · Reliability',
        result: '~1s',
        resultLabel: 'user record sync time',
        title: 'Real-time event-driven architecture',
        situation:
            'User data between Tasking and the legacy EMR databases synchronized through hourly cron jobs and S3 CSV uploads. Syncs lagged by more than an hour, data bugs were frequent, and database CPU spiked to 90% during peak traffic.',
        action: 'I led an asynchronous AWS SNS/SQS eventing project to replace the batch jobs. I guided the team through event filtering, multi-layer validation, and dead-letter queues so records stayed intact across the two database schemas.',
        outcome:
            'Sync time fell from over an hour to about a second across 17,000 daily messages. Peak database CPU dropped from 90% to 40%, timeout errors ended, and P2 and P3 production defects fell.',
    },
    {
        id: 'case-3',
        label: 'Process',
        result: '100+',
        resultLabel: 'engineers on the shared BDD standard',
        title: 'Company-wide BDD and quality standards',
        situation:
            'Cross-application integration defects kept reaching production because disconnected engineering teams tested in inconsistent ways.',
        action: 'I ran bi-monthly BDD refinement meetings and drove adoption of a shared testing repository across dozens of teams and 100+ engineers. I also brought 20+ Mirth channels into CI/CD with automated tests.',
        outcome:
            'Seven Apollo microservices reached 100% API integration test coverage, and the quality standard spread across the engineering organization. Automated Mirth deploys removed manual incidents on about 1.5 million daily healthcare messages.',
    },
]

export const howILead = [
    {
        title: 'Feedback and growth',
        body: 'I hold biweekly 1:1s with each engineer focused on skill development, and write annual performance evaluations.',
    },
    {
        title: 'Delivery',
        body: 'I serve as embedded scrum master, leading sprint planning and retrospectives. The team ships biweekly releases, and quarterly planning with cross-functional stakeholders went from two days to three hours.',
    },
    {
        title: 'Code quality and tech debt',
        body: 'I lead bi-monthly BDD test-process meetings and drove adoption of a shared testing repository across 100+ engineers.',
    },
    {
        title: 'AI-native development',
        body: 'I focus on AI-native development, ensuring team adoption of Cursor rules, skills, hooks, and MCP integrations that streamline developer workflows and enforce consistent architectural patterns.',
    },
]

export const proofPoints = [
    {
        value: '7+ yrs',
        label: 'software engineering experience',
    },
    {
        value: '4 yrs',
        label: 'leading software teams',
    },
    {
        value: '100+',
        label: 'production releases shipped by my teams',
    },
]

export const leadershipContext = 'WebPT · 2021–Present'

export const projectsList = [
    {
        link: 'https://github.com/jessehoffmann/Personal-Website',
        title: 'Portfolio',
        technologies: 'React, React Router, MUI, AWS Amplify, Formspree',
        description:
            "The website you're looking at right now! This React based website is deployed with AWS Amplify and utilizes the following:",
        details: [
            'React Router for page routing',
            'MUI components for layout and responsive design',
            'Formspree API for secure emails through the contact page',
        ],
    },
    {
        link: 'https://github.com/jessehoffmann/Catalog',
        title: 'Catalog',
        technologies: 'Python, Flask, SQLAlchemy, OAuth 2.0',
        description:
            'This application was designed for catalog-style record keeping. Features include:',
        details: [
            'Runs on vagrant for creating virtual development environment',
            'Built with Python Flask framework',
            'Uses SQLAlchemy for object-relational mapping',
            'Ensures secure user authorization with OAuth 2.0',
        ],
    },
    {
        link: 'https://github.com/jessehoffmann/Movie-Trailer-Website',
        title: 'Movie Trailers',
        technologies: 'Python, HTML, CSS',
        description:
            "Simple full stack application that uses Python's object-oriented style programming and simple HTML/CSS to display trailers of my favorite movies.",
    },
    {
        link: 'https://github.com/jessehoffmann/Neighborhood-Map',
        title: 'Map',
        technologies: 'JavaScript, Knockout.js, jQuery',
        description:
            'Javascript application that utilizes Knockout.js features of data-binding and automatic UI refresh. It also takes advantage of Ajax (jQuery) for API requests.',
    },
    {
        link: 'https://github.com/jessehoffmann/oop-applications',
        title: 'OOP Applications',
        technologies: 'Java: Blackjack game, expense tracker',
        description:
            'Various Java applications utilizing object oriented design principles. Applications include:',
        details: ['Single player Blackjack game', 'Expense tracker'],
    },
]
