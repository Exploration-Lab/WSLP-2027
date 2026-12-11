interface SiteConfig {
    website_url: string,
    banner_path: string,
    x_handle: string,
    keywords: string,
    authors: string,
    logo_path: string;
    name: string;
    description: string;
    main_conf: string;
    main_conf_link: string;
    location: string;
    date: string;
    nav_title: string;
    nav_items: Array<{ name: string; href: string }>;
    buttons: Array<{ name: string; href: string }>;
    anthology_link: string;
    email_link: string;
    youtube_link: string;
    x_link: string;
    github_link: string;
    bluesky_link: string;
    program_events: Array<{
        start_time: string;
        end_time: string;
        description: string;
        papers: Array<{ title: string; authors: string }> | undefined;
    }>;
    invited_speakers: Array<{
        image_path: string;
        name: string;
        affiliation: string;
        description: string;
        title: string;
        link: string;
    }>;
    panelists: Array<{
        image_path: string;
        name: string;
        affiliation: string;
        link: string;
    }>;
    sponsors: Array<{
        image_path: string;
        link: string;
    }>;
    organizers: Array<{
        image_path: string;
        name: string;
        affiliation: string;
        description: string;
        link: string;
    }>;
    faq_items: Array<{
        question: string;
        answer: string;
    }>;
}
const site_config: SiteConfig = {
    website_url: "https://exploration-lab.github.io/WSLP-2027",
    banner_path: "/WSLP-2027/logo1.png",
    x_handle: "@WSLP",
    keywords: "WSLP, NLP, Workshop, Sign Language Translation, Sign Language Recognition, Low-Resource Languages, Shared Task, Sign Language Processing, Multimodal Machine Learning, Indian Sign Language",
    authors: "WSLP 2027 Organizers",
    logo_path: "/WSLP-2027/logo1.png",
    name: "WSLP 2027",
    description: "3rd Workshop on Sign Language Processing (WSLP-2027)",
    // TODO: fill in once the host conference is confirmed.
    main_conf: "TBA",
    main_conf_link: "#",
    location: "TBA",
    date: "TBA",
    nav_title: "WSLP-2027",
    nav_items: [
        { name: "Call for Papers", href: "/WSLP-2027/call" },
        { name: "Shared Task", href: "/WSLP-2027/task" },
        { name: "Program", href: "/WSLP-2027/#program" },
        { name: "Organizers", href: "/WSLP-2027/#organizers" },
        { name: "Important Dates", href: "/WSLP-2027/#news" },
    ],
    buttons: [
        { name: "Call for Papers", href: "/WSLP-2027/call" },
        { name: "Shared Task", href: "/WSLP-2027/task" },
    ],
    // Set once the proceedings are published, e.g. "https://aclanthology.org/volumes/2027.wslp-1/".
    anthology_link: "",
    email_link: "isign.benchmark@gmail.com",
    // youtube_link: "",
    // x_link: "",
    // github_link: "",
    // bluesky_link: "",
    program_events: [],
    invited_speakers: [],
    panelists: [],
    sponsors: [],
    organizers: [
        {
            image_path: "/WSLP-2027/Ashutosh-New.jpg",
            name: "Ashutosh Modi",
            affiliation: "Indian Institute of Technology Kanpur (IIT Kanpur), India",
            description: "",
            link: "https://ashutosh-modi.github.io/",
        },
        {
            image_path: "/WSLP-2027/Sanjeet-Singh.jpg",
            name: "Sanjeet Singh",
            affiliation: "Ph.D. Student, Indian Institute of Technology Kanpur (IIT Kanpur), India",
            description: "",
            link: "https://sites.google.com/view/sanjeet-singh",
        },
        {
            image_path: "/WSLP-2027/Abhinav-Joshi.png",
            name: "Abhinav Joshi",
            affiliation: "Ph.D. Student, Indian Institute of Technology Kanpur (IIT Kanpur), India",
            description: "",
            link: "https://www.cse.iitk.ac.in/users/ajoshi/",
        },
    ],
    faq_items: [
        {
            question: "Are dual submissions allowed?",
            answer: "Yes, dual submissions are allowed if the other venue also allows dual submissions. If your submission is accepted to the archival track of WSLP, you will have to withdraw your submission to the other venue. Dual submissions to WSLP and its host conference (including ARR) are not allowed.",
        },
    ],
};

export default site_config;
