import { ShareConfig } from "./social-providers";

type UseShareConfig = ShareConfig & {
    clipboardTimeout?: number;
}

export const useShare = ({ url, title, text, clipboardTimeout = 2000 }: UseShareConfig) => {
    const shareConfig = {
        url,
        ...(title && { title }),
        ...(text && { text }),
    }

    return {};
};