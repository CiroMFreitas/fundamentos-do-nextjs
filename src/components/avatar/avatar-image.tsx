import { cn } from "@/lib/utils";
import Image, { ImageProps } from "next/image";

type AvatarSize = "xs" | "sm";

type AvatarImageProps = Omit<ImageProps, "height" | "width"> & {
    size?: AvatarSize;
};

const avatarSize = {
    xs: "h-5 w-5",
    sm: "h-9 w-9"
}

export function AvatarImage({
    src,
    alt,
    size = "xs",
    ...props
}: AvatarImageProps) {
    return (
        <div className={cn("relative overflow-hidden rounded-full bordewr-blue-200 border-[1px]", avatarSize[size])}>
            <Image
                src={src}
                alt={alt}
                fill
                {...props}
            />
        </div>
    );
}