import { useState } from "react";
import { getTeamLogoInfo } from "../data/teamLogos";

interface TeamLogoProps {
    teamName: string;
    size?: number;
    className?: string;
}

export default function TeamLogo({
                                     teamName,
                                     size = 24,
                                     className = "",
                                 }: TeamLogoProps) {
    const [imgError, setImgError] = useState(false);
    const info = getTeamLogoInfo(teamName);

    if (info.logoUrl && !imgError) {
        return (
            <img
                src={info.logoUrl}
                alt={`Logo ${teamName}`}
                width={size}
                height={size}
                loading="lazy"
                onError={() => setImgError(true)}
                className={`object-fit-contain flex-shrink-0 ${className}`}
                style={{ width: size, height: size }}
            />
        );
    }

    const fontSize =
        info.shortName.length >= 4 ? 9 : info.shortName.length === 3 ? 10.5 : 12;

    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 36 40"
            className={`flex-shrink-0 ${className}`}
            aria-label={`Logo ${teamName}`}
        >
            <path
                d="M18 2L32 7.5V19.5C32 28.8 25.8 35.6 18 38C10.2 35.6 4 28.8 4 19.5V7.5L18 2Z"
                fill={info.primaryColor}
                stroke={info.secondaryColor}
                strokeWidth="2.2"
            />
            <text
                x="18"
                y="23.5"
                textAnchor="middle"
                fill={info.secondaryColor}
                fontSize={fontSize}
                fontWeight="700"
                fontFamily="system-ui, -apple-system, sans-serif"
            >
                {info.shortName}
            </text>
        </svg>
    );
}