import Image, { ImageProps } from "next/image";

type AvatarImageProps = ImageProps;

export function AvatarImage({
    src,
    alt,
    width = 40,
    height = 40,
    ...props
}: AvatarImageProps) {
    return (
        <Image
            className="w-10 h-10 rounded-full"
            src={src}
            alt={alt}
            width={width}
            height={height}
            {...props}
        />
    );
}