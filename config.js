/**
 * CONFIG.JS - Part of the Creator (POTC) Site Configuration
 */

const POTC_CONFIG = {
    // --- MAIN CREATOR INFO ---
    creator: {
        name: "PART OF THE CREATOR",
        handle: "@partofthecreator",
        tagline: "Creation • Analysis • Community",
        typewriterTexts: [
            "Official hub for creative works and video breakdowns.",
            "In-depth analysis, lore stories, and creative explorations.",
            "Home of a passionate community of creators & viewers.",
            "Explore our latest productions and connect with us!"
        ]
    },

    // --- SOCIAL MEDIA LINKS ---
    socials: {
        discord: {
            url: "https://discord.gg/m7pW24cj5t",
            label: "Discord Server",
            tooltip: "Join our official Discord community"
        },
        youtube: {
            url: "https://www.youtube.com/@PartofTheCreator",
            label: "YouTube Channel",
            tooltip: "Subscribe on YouTube"
        },
        twitter: {
            url: "https://x.com/potcnexus",
            label: "Twitter / X",
            tooltip: "Follow latest updates on X"
        },
        tiktok: {
            url: "https://www.tiktok.com/@partofthecreator",
            label: "TikTok",
            tooltip: "Watch short clips on TikTok"
        },
        instagram: {
            url: "https://www.instagram.com/partofthecreator/",
            label: "Instagram",
            tooltip: "Behind the scenes on Instagram"
        }
    },

    // --- POLAROID CAROUSEL (5 PLATFORMS) ---
    polaroids: [
        {
            id: 1,
            badge: "Discord Community",
            title: "Community Hub",
            description: "The primary meeting place for our community. Discuss new videos, share creative ideas, and join exclusive events.",
            image: "polaroid_community.jpg",
            link: "https://discord.gg/m7pW24cj5t",
            buttonText: "Join Discord"
        },
        {
            id: 2,
            badge: "YouTube Channel",
            title: "Long-form Video Analysis",
            description: "Deep dives, video essays, lore breakdowns, and cinematic stories published regularly on our main YouTube channel.",
            image: "youtube.png",
            link: "https://www.youtube.com/@PartofTheCreator",
            buttonText: "Watch YouTube"
        },
        {
            id: 3,
            badge: "Twitter / X News",
            title: "Real-time Thoughts & Updates",
            description: "Stay in the loop with real-time commentary, project announcements, polls, and quick updates on X.",
            image: "POTC.png",
            link: "https://x.com/potcnexus",
            buttonText: "Follow on X"
        },
        {
            id: 4,
            badge: "TikTok Shorts",
            title: "Quick Edits & Highlights",
            description: "Bite-sized video edits, key highlights, and engaging short-form content formatted for mobile devices.",
            image: "polaroid_tiktok.jpg",
            link: "https://www.tiktok.com/@partofthecreator",
            buttonText: "Follow TikTok"
        },
        {
            id: 5,
            badge: "Instagram & Stories",
            title: "Behind The Scenes",
            description: "Exclusive glimpses into the editing suite, creative process, draft notes, and daily life on Instagram Stories.",
            image: "polaroid_desk.jpg",
            link: "https://www.instagram.com/partofthecreator/",
            buttonText: "Follow Instagram"
        }
    ],

    // --- YOUTUBE VIDEO DATA ---
    youtubeSection: {
        latestVideo: {
            id: "APNLse-zmdQ",
            url: "https://youtu.be/APNLse-zmdQ?si=IyDPewt1vQU4YiRV",
            embedUrl: "https://www.youtube.com/embed/APNLse-zmdQ",
            image: "youtube2.png",
            title: "The Pale Thorn Circle and The Incorlands",
            description: "A comprehensive breakdown of the history, origins, and secrets of Valétoiale’s most formidable coven — The Pale Thorn Circle — and the sovereign sanctuary of The Incorlands."
        },
        mostPopular: {
            id: "mpzF8QAjudM",
            url: "https://youtu.be/mpzF8QAjudM",
            embedUrl: "https://www.youtube.com/embed/mpzF8QAjudM",
            image: "youtube.png",
            title: "Nexus Season 1 Explained",
            description: "In this video, we dive deep into a fractured world of outlawed magic, divine politics, and cosmic anomalies exactly one hundred years after the calendar was rewritten by a god's assassination. From Severian’s desperate search across parallel worlds for his missing son, to the notorious immortal witch Selquessa, and the orphaned outcast Frederik surviving a war-torn kingdom, we break down every essential character, faction, and lore secret from the first season."
        }
    },

    // --- MEDIA GRID ---
    mediaGrid: {
        tiktok: {
            title: "TikTok",
            embedUrl: "https://www.tiktok.com/embed/v2/7416390196238617888",
            url: "https://www.tiktok.com/@partofthecreator",
            badge: "TikTok Short"
        },
        instagramReel: {
            title: "Instagram",
            embedUrl: "https://www.instagram.com/partofthecreator/embed",
            url: "https://www.instagram.com/partofthecreator/",
            badge: "Instagram Reel"
        },
        nextVideoTeaser: {
            badge: "UPCOMING VIDEO",
            title: "The Part of The Creator theory",
            description: "An in-depth breakdown exploring the core concept of Part of the Creator (POTC) — explaining what it truly is, its fundamental philosophy, and the governing laws of physics that define its universe.",
            thumbnail: "upcoming.png",
            releaseText: "Release Date: August 14, 2026 at 10:00 AM CEST",
            launchDate: "2026-08-14T10:00:00+02:00"
        }
    },

    // --- EXACT STATISTICS ---
    stats: [
        {
            id: "yt-subs",
            platform: "YouTube",
            icon: "youtube",
            value: 130,
            suffix: "+",
            label: "Subscribers"
        },
        {
            id: "tiktok-followers",
            platform: "TikTok",
            icon: "tiktok",
            value: 40,
            suffix: "+",
            label: "Followers"
        },
        {
            id: "ig-followers",
            platform: "Instagram",
            icon: "instagram",
            value: 10,
            suffix: "+",
            label: "Followers"
        },
        {
            id: "twitter-followers",
            platform: "Twitter / X",
            icon: "twitter",
            value: 3,
            suffix: "+",
            label: "Followers"
        }
    ]
};
