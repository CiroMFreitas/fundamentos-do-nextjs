import { Link } from "lucide-react";

export type ShareConfig = {
    url: string;
    title?: string;
    text?: string;
};

export type SocialProvider = keyof typeof SOCIAL_PROVIDERS | "clipboard";

export const SOCIAL_PROVIDERS = {
    linkedin: {
        name: "LinkedIn",
        icon: <Link className="w-4 h-4" />,
        shareUrl: (config: ShareConfig) => `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(config.url)}`
    },
    facebook: {
        name: "Facebook",
        icon: <Link className="w-4 h-4" />,
        shareUrl: (config: ShareConfig) => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(config.url)}`
    },
    slack: {
        name: "Slack",
        icon: <Link className="w-4 h-4" />,
        shareUrl: (config: ShareConfig) => `https://slack.com/share?url=${encodeURIComponent(config.url)}&text=${encodeURIComponent(config.title || '')}`
    },
    twitter: {
        name: "Twitter",
        icon: <Link className="w-4 h-4" />,
        shareUrl: (config: ShareConfig) => `https://twitter.com/intent/tweet?url=${encodeURIComponent(config.url)}&text=${encodeURIComponent(config.title || '')}`
    },
    threads: {
        name: "Threads",
        icon: <Link className="w-4 h-4" />,
        shareUrl: (config: ShareConfig) => `https://www.threads.net/share?url=${encodeURIComponent(config.url)}&text=${encodeURIComponent(config.title || '')}`
    }
}