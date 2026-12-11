export interface TeamLogoInfo {
    logoUrl?: string;
    shortName: string;
    primaryColor: string;
    secondaryColor: string;
}

export const TEAM_LOGOS: Record<string, TeamLogoInfo> = {
    // Ngoại Hạng Anh (Premier League)
    "Arsenal": {
        logoUrl: "https://ssl.gstatic.com/onebox/media/sports/logos/optimized/4us2nCgl6kgZc0t3hpW75Q_500x500.png",
        shortName: "ARS",
        primaryColor: "#EF0107",
        secondaryColor: "#FFFFFF",
    },
    "Chelsea": {
        logoUrl: "https://ssl.gstatic.com/onebox/media/sports/logos/optimized/fhBITrIlbQxhVB6IjxUO6Q_500x500.png",
        shortName: "CHE",
        primaryColor: "#034694",
        secondaryColor: "#FFFFFF",
    },
    "Liverpool": {
        logoUrl: "https://ssl.gstatic.com/onebox/media/sports/logos/optimized/nGfV05dipbAc7zzojivKew_500x500.png",
        shortName: "LIV",
        primaryColor: "#C8102E",
        secondaryColor: "#FFFFFF",
    },
    "Aston Villa": {
        logoUrl: "https://ssl.gstatic.com/onebox/media/sports/logos/optimized/uyNNelfnFvCEnsLrUL-j2Q_500x500.png",
        shortName: "AVL",
        primaryColor: "#670E36",
        secondaryColor: "#95BFE5",
    },
    "Manchester City": {
        logoUrl: "https://ssl.gstatic.com/onebox/media/sports/logos/optimized/z44l-a0W1v5FmgPnemV6Xw_500x500.png",
        shortName: "MCI",
        primaryColor: "#6CABDD",
        secondaryColor: "#1C2C5B",
    },
    "Tottenham Hotspur": {
        logoUrl: "https://ssl.gstatic.com/onebox/media/sports/logos/optimized/k3Q_mKE98Dnohrcea0JFgQ_500x500.png",
        shortName: "TOT",
        primaryColor: "#132257",
        secondaryColor: "#FFFFFF",
    },
    "Manchester United": {
        logoUrl: "https://ssl.gstatic.com/onebox/media/sports/logos/optimized/udQ6ns69PctCv143h-GeYw_500x500.png",
        shortName: "MUN",
        primaryColor: "#DA291C",
        secondaryColor: "#FBE122",
    },
    "Newcastle United": {
        logoUrl: "https://ssl.gstatic.com/onebox/media/sports/logos/optimized/96CcNNQ0AYDAbssP0V9LuQ_500x500.png",
        shortName: "NEW",
        primaryColor: "#241F20",
        secondaryColor: "#FFFFFF",
    },
    "Brighton & Hove": {
        logoUrl: "https://ssl.gstatic.com/onebox/media/sports/logos/optimized/EKIe0e-ZIphOcfQAwsuEEQ_500x500.png",
        shortName: "BHA",
        primaryColor: "#0057B8",
        secondaryColor: "#FFFFFF",
    },
    "Nottingham Forest": {
        logoUrl: "https://ssl.gstatic.com/onebox/media/sports/logos/optimized/Zr6FbE-8pDH7UBpWCO8U9A_500x500.png",
        shortName: "NFO",
        primaryColor: "#DD0000",
        secondaryColor: "#FFFFFF",
    },
    "Fulham": {
        logoUrl: "https://ssl.gstatic.com/onebox/media/sports/logos/optimized/Gh7_5p3n364p4vxeM8FhNg_500x500.png",
        shortName: "FUL",
        primaryColor: "#111111",
        secondaryColor: "#FFFFFF",
    },
    "Brentford": {
        logoUrl: "https://ssl.gstatic.com/onebox/media/sports/logos/optimized/QOUce0WQBYqnkSmN6_TxGA_500x500.png",
        shortName: "BRE",
        primaryColor: "#E30613",
        secondaryColor: "#FFFFFF",
    },

    // V-League
    "Thép Xanh Nam Định": {
        logoUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGgz5nb0BI1OJysIEScjX63eqI_K4ke4ciQkUnFH64KA&s",
        shortName: "NĐ",
        primaryColor: "#00529B",
        secondaryColor: "#FFFFFF",
    },
    "Hà Nội FC": {
        logoUrl: "https://cdn.haitrieu.com/wp-content/uploads/2022/03/logo-clb-bong-da-ha-noi.png",
        shortName: "HN",
        primaryColor: "#4B2884",
        secondaryColor: "#FFD700",
    },
    "Công An Hà Nội": {
        logoUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQw0EN-TzRvf_9FTD2brXmPye-Zx_0GhK9mFDTEDP54aQ&s",
        shortName: "CAHN",
        primaryColor: "#D71920",
        secondaryColor: "#FFD700",
    },
    "Thể Công Viettel": {
        logoUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQS-TOSDVC7F0cYT5RynJZI-froic3SpO8qD4JWwMNhiQ&s",
        shortName: "TCVT",
        primaryColor: "#EE0033",
        secondaryColor: "#FFFFFF",
    },
    "Hoàng Anh Gia Lai": {
        logoUrl: "https://upload.wikimedia.org/wikipedia/commons/8/8d/Logo_clb_HAGL.png?utm_source=vi.wikipedia.org&utm_campaign=index&utm_content=original",
        shortName: "HAGL",
        primaryColor: "#004B8D",
        secondaryColor: "#FFCC00",
    },
    "Đông Á Thanh Hóa": {
        logoUrl: "https://upload.wikimedia.org/wikipedia/vi/archive/d/d2/20260813090957%21Logo_CLB_%C4%90ATH.png",
        shortName: "ĐATH",
        primaryColor: "#F5C400",
        secondaryColor: "#003399",
    },
    "Bình Định": {
        logoUrl: "https://thumb.wikimedia.org/wikipedia/vi/thumb/9/99/Bi%E1%BB%83u_tr%C6%B0ng_t%E1%BB%89nh_B%C3%ACnh_%C4%90%E1%BB%8Bnh.svg/3840px-Bi%E1%BB%83u_tr%C6%B0ng_t%E1%BB%89nh_B%C3%ACnh_%C4%90%E1%BB%8Bnh.svg.png?utm_source=vi.wikipedia.org&utm_campaign=index&utm_content=thumbnail",
        shortName: "BĐ",
        primaryColor: "#E65100",
        secondaryColor: "#FFFFFF",
    },
    "Hải Phòng": {
        logoUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYKsctUcJLxkW0VgmGv_pyOiqY2yRSJ3tnbbg331u65w&s",
        shortName: "HP",
        primaryColor: "#D32F2F",
        secondaryColor: "#FFFFFF",
    },
    "Sông Lam Nghệ An": {
        logoUrl: "https://upload.wikimedia.org/wikipedia/vi/b/bd/SLNA_FC_2022.svg?utm_source=vi.wikipedia.org&utm_campaign=index&utm_content=original",
        shortName: "SLNA",
        primaryColor: "#FFD600",
        secondaryColor: "#0D47A1",
    },
    "Becamex Bình Dương": {
        logoUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwaNFsgII7i_EXZ06KShiDqkUUtIqhw84ytSFsN3ktdA&s",
        shortName: "BBD",
        primaryColor: "#1565C0",
        secondaryColor: "#FFFFFF",
    },
    "Hồng Lĩnh Hà Tĩnh": {
        logoUrl: "https://thumb.wikimedia.org/wikipedia/vi/thumb/2/22/HLHT_FC.svg/1280px-HLHT_FC.svg.png?utm_source=vi.wikipedia.org&utm_campaign=index&utm_content=thumbnail",
        shortName: "HLHT",
        primaryColor: "#C62828",
        secondaryColor: "#FFEB3B",
    },

    // La Liga
    "Real Madrid": {
        logoUrl: "https://ssl.gstatic.com/onebox/media/sports/logos/optimized/Th4fAVAZeCJWRcKoLW7koA_500x500.png",
        shortName: "RMA",
        primaryColor: "#1D428A",
        secondaryColor: "#FEBE10",
    },
    "Barcelona": {
        logoUrl: "https://ssl.gstatic.com/onebox/media/sports/logos/optimized/paYnEE8hcrP96neHRNofhQ_500x500.png",
        shortName: "BAR",
        primaryColor: "#A50044",
        secondaryColor: "#004D98",
    },
    "Atletico Madrid": {
        logoUrl: "https://ssl.gstatic.com/onebox/media/sports/logos/optimized/pEqmA7CL-VRo4Llq3rwIPA_500x500.png",
        shortName: "ATM",
        primaryColor: "#CB3524",
        secondaryColor: "#FFFFFF",
    },
    "Osasuna": {
        logoUrl: "https://ssl.gstatic.com/onebox/media/sports/logos/optimized/pk-hNCNpGM_JDoHHvLVF-Q_500x500.png",
        shortName: "OSA",
        primaryColor: "#0A346F",
        secondaryColor: "#D91A21",
    },
    "Real Sociedad": {
        logoUrl: "https://ssl.gstatic.com/onebox/media/sports/logos/optimized/w8tb1aeBfVZIj9tZXf7eZg_500x500.png",
        shortName: "RSO",
        primaryColor: "#0067B1",
        secondaryColor: "#FFFFFF",
    },
    "Alaves": {
        logoUrl: "https://ssl.gstatic.com/onebox/media/sports/logos/optimized/RUcTOeFcBc7q7uku1nR_iQ_500x500.png",
        shortName: "ALA",
        primaryColor: "#0053A0",
        secondaryColor: "#FFFFFF",
    },
    "Villarreal": {
        logoUrl: "https://ssl.gstatic.com/onebox/media/sports/logos/optimized/WKH7Ak5cYD6Qm1EEqXzmVw_500x500.png",
        shortName: "VIL",
        primaryColor: "#FFE667",
        secondaryColor: "#005187",
    },
    "Athletic Bilbao": {
        logoUrl: "https://ssl.gstatic.com/onebox/media/sports/logos/WnwStUjLyaWfqWoT2gpX-w_500x500.png",
        shortName: "ATH",
        primaryColor: "#EE2523",
        secondaryColor: "#FFFFFF",
    },

    // Serie A
    "AC Milan": {
        logoUrl: "https://ssl.gstatic.com/onebox/media/sports/logos/optimized/0E1JciuKLW0EbG48I5cFRQ_500x500.png",
        shortName: "MIL",
        primaryColor: "#FB090B",
        secondaryColor: "#000000",
    },
    "Inter Milan": {
        logoUrl: "https://ssl.gstatic.com/onebox/media/sports/logos/optimized/l2-icwsMhIvsbRw8AwC1yg_500x500.png",
        shortName: "INT",
        primaryColor: "#010E80",
        secondaryColor: "#FFFFFF",
    },
    "Juventus": {
        logoUrl: "https://ssl.gstatic.com/onebox/media/sports/logos/optimized/Y5vu3UZBApWMe4i66MimpA_500x500.png",
        shortName: "JUV",
        primaryColor: "#111111",
        secondaryColor: "#FFFFFF",
    },
    "Napoli": {
        logoUrl: "https://ssl.gstatic.com/onebox/media/sports/logos/optimized/ueX_32AIja-hLmJSHpUuFg_500x500.png",
        shortName: "NAP",
        primaryColor: "#12A0D7",
        secondaryColor: "#FFFFFF",
    },
    "Torino": {
        logoUrl: "https://ssl.gstatic.com/onebox/media/sports/logos/optimized/ovE3HSEx4GWXkW8GU7KVhA_500x500.png",
        shortName: "TOR",
        primaryColor: "#8A1E03",
        secondaryColor: "#FFFFFF",
    },
    "Atalanta": {
        logoUrl: "https://ssl.gstatic.com/onebox/media/sports/logos/aRlyKnUTdE3GoCZaofdwvg_500x500.png",
        shortName: "ATA",
        primaryColor: "#1E71B8",
        secondaryColor: "#000000",
    },
    "Fiorentina": {
        logoUrl: "https://ssl.gstatic.com/onebox/media/sports/logos/optimized/h-HS2cEVCwMJZFSlwYeWmA_500x500.png",
        shortName: "FIO",
        primaryColor: "#482E92",
        secondaryColor: "#FFFFFF",
    },
    "Lazio": {
        logoUrl: "https://ssl.gstatic.com/onebox/media/sports/logos/optimized/VCmS5WyitnqY3ECAr0UYGw_500x500.png",
        shortName: "LAZ",
        primaryColor: "#87D8F7",
        secondaryColor: "#153668",
    },

    // Cúp C1 (Champions League)
    "Bayern Munich": {
        logoUrl: "https://ssl.gstatic.com/onebox/media/sports/logos/optimized/-_cmntP5q_pHL7g5LfkRiw_500x500.png",
        shortName: "BAY",
        primaryColor: "#DC052D",
        secondaryColor: "#FFFFFF",
    },
    "Borussia Dortmund": {
        logoUrl: "https://ssl.gstatic.com/onebox/media/sports/logos/optimized/FZnTSH2rbHFos4BnlWAItw_500x500.png",
        shortName: "BVB",
        primaryColor: "#FDE100",
        secondaryColor: "#000000",
    },
    "Paris Saint-Germain": {
        shortName: "PSG",
        primaryColor: "#004170",
        secondaryColor: "#DA291C",
    },
    "Sporting CP": {
        shortName: "SCP",
        primaryColor: "#008057",
        secondaryColor: "#FFFFFF",
    },
    "AS Monaco": {
        shortName: "ASM",
        primaryColor: "#E51B24",
        secondaryColor: "#FFFFFF",
    },
};

export function getTeamLogoInfo(teamName: string): TeamLogoInfo {
    const exact = TEAM_LOGOS[teamName.trim()];
    if (exact) return exact;

    const words = teamName.trim().split(/\s+/);
    const shortName =
        words.length === 1
            ? words[0].slice(0, 3).toUpperCase()
            : words
                .slice(0, 3)
                .map((w) => w[0])
                .join("")
                .toUpperCase();

    return {
        shortName,
        primaryColor: "#198754",
        secondaryColor: "#FFFFFF",
    };
}