import Image from 'next/image';
import sponsorsJson from '../data/sponsors.json';

interface Sponsor {
    name: string;
    url: string;
}

interface SponsorData {
    title: Sponsor[];
    platinum: Sponsor[];
    diamond: Sponsor[];
    gold: Sponsor[];
    silver: Sponsor[];
    bronze: Sponsor[];
    platformPartner: Sponsor[];
    careerAndStartupPartner: Sponsor[];
}

const SponsorData = sponsorsJson as SponsorData;

type TierKey = keyof SponsorData;

// `accent` is the glow color shown when hovering a logo in that tier.
// Match these to the colors used in each tier's banner SVG.
const tier: { key: TierKey; name: string; accent: string }[] = [
    { key: 'title', name: 'Title', accent: '#FF4D4D' },
    { key: 'platinum', name: 'Platinum', accent: '#39ACF6' },
    { key: 'diamond', name: 'Diamond', accent: '#6060da' },
    { key: 'gold', name: 'Gold', accent: '#FFC933' },
    { key: 'silver', name: 'Silver', accent: '#C0C0C0' },
    { key: 'bronze', name: 'Bronze', accent: '#c28241' },
    { key: 'platformPartner', name: 'Platform Partner', accent: '#b480bd' },
    { key: 'careerAndStartupPartner', name: 'Career and Startup Partner', accent: '#6FADBC' },
];

const Sponsors = () => {

    // Map sponsor identifiers to actual image filenames in /public/sponsors.
    const sponsorFileMap: Record<string, string> = {
        devfolio: 'devfolio.png',
        ethindia: 'ethindia.png',
        indeed: 'Indeed.png',
        interviewbuddy: 'interviewBuddy.png',
        aops: 'aops.png',
        fueler: 'fueler.png',
        stockedge: 'stockedge.jpeg',
    };

    // Customize individual sponsor logo sizes.
    // Format: 'sponsor-name': 'desktop-width mobile-width'
    const sponsorSizeMap: Record<string, string> = {
        wyntrix: 'sm:w-[20%] w-[30%]',
    };

    return (
        <section className='w-full h-full mx-auto pt-[10%]' id="sponsors">

            {/* Heading */}
            <div className='text-center text-sponsors font-kleemax text-scale-40 drop-shadow-gold'>
                SPONSORS
            </div>

            {/* Sponsor Tiers */}
            <div className='w-full px-[2%] py-[8%] sm:p-[5%] flex flex-col'>

                {tier.map(({ key, name, accent }) => {

                    const tierData = SponsorData[key];

                    // Hide empty tiers
                    if (!tierData || tierData.length === 0) return null;

                    return (
                        <div
                            key={key}
                            className='flex flex-wrap justify-center my-[2%] px-0 sm:px-[5%] relative'
                        >

                            {/* Tier Banner */}
                            <Image
                                className="backdrop-blur w-full"
                                src={`/${key}.svg`}
                                width={600}
                                height={200}
                                alt={`${name} tier banner`}
                            />

                            {/* Sponsors inside the tier */}
                            <div className="absolute w-[88%] sm:w-[80%] h-[58%] top-[34%] flex gap-[3%] sm:gap-[4%] items-center justify-center overflow-hidden">

                                {tierData.map((sponsor, idx) => {
                                    const sponsorKey = sponsor.name.toLowerCase();

                                    return (
                                        <a
                                            key={idx}
                                            href={sponsor.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`Visit ${sponsor.name}`}
                                            style={{ '--tier-color': accent } as React.CSSProperties}
                                            className={`flex items-center justify-center min-w-0 max-h-full hover:scale-[1.02] hover:[filter:drop-shadow(0_0_14px_color-mix(in_srgb,var(--tier-color)_55%,transparent))] focus-visible:[filter:drop-shadow(0_0_14px_color-mix(in_srgb,var(--tier-color)_22%,transparent))] outline-none transition-[transform,filter] duration-300 ease-in-out ${
                                                sponsorSizeMap[sponsorKey] ??
                                                'sm:w-[20%] w-[30%]'
                                            }`}
                                        >
                                            <Image
                                                className="backdrop-blur object-contain w-full h-auto max-h-full"
                                                src={`/sponsors/${
                                                    sponsorFileMap[sponsorKey] ??
                                                    `${sponsorKey}.png`
                                                }`}
                                                width={600}
                                                height={200}
                                                alt={`${sponsor.name} Logo`}
                                            />
                                        </a>
                                    );
                                })}

                            </div>
                        </div>
                    );
                })}

            </div>

            {/* Apply Button */}
            <div className="flex w-full justify-center mt-[5%] px-4">
                <a
                    href="https://app.notion.com/p/Sponsor-Application-Guide-Winter-of-Code-6-0-41ae8dbda8838099ace7d99da340e763?source=copy_link"
                    target='_blank'
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto flex justify-center"
                >
                    <button
                        className="glow-button w-full sm:w-auto"
                        style={{
                            '--glow-color': '#44A7F0',
                            '--glow-spread-color': 'rgba(68, 167, 240, 0.781)',
                            '--enhanced-glow-color': 'rgb(100, 186, 245)',
                            '--btn-color': 'rgb(25, 80, 120)',
                        } as React.CSSProperties}
                    >
                        BECOME A SPONSOR
                    </button>
                </a>
            </div>

            <style jsx>{`
                .glow-button {
                    border: 0.25em solid var(--glow-color);
                    padding: 0.8em 1.5em;
                    color: var(--glow-color);
                    font-size: 12px;
                    font-weight: bold;
                    font-family: 'Chakra Petch', sans-serif;
                    cursor: pointer;
                    background-color: var(--btn-color);
                    border-radius: 1em;
                    outline: none;
                    box-shadow: 0 0 1em 0.25em var(--glow-color),
                        0 0 4em 1em var(--glow-spread-color),
                        inset 0 0 0.74em 0.25em var(--glow-color);
                    text-shadow: 0 0 0.5em var(--glow-color);
                    position: relative;
                    transition: all 0.3s;
                }

                @media (min-width: 640px) {
                    .glow-button {
                        padding: 1em 3em;
                        font-size: 15px;
                    }
                }

                .glow-button::after {
                    pointer-events: none;
                    content: "";
                    position: absolute;
                    top: 120%;
                    left: 0;
                    height: 100%;
                    width: 100%;
                    background-color: var(--glow-spread-color);
                    filter: blur(2em);
                    opacity: 0.7;
                    transform: perspective(1.5em) rotateX(35deg) scale(1, 0.6);
                }

                .glow-button:hover {
                    color: var(--btn-color);
                    background-color: var(--glow-color);
                    box-shadow: 0 0 1em 0.25em var(--glow-color),
                        0 0 4em 2em var(--glow-spread-color),
                        inset 0 0 0.75em 0.25em var(--glow-color);
                }

                .glow-button:active {
                    box-shadow: 0 0 0.6em 0.25em var(--glow-color),
                        0 0 2.5em 2em var(--glow-spread-color),
                        inset 0 0 0.5em 0.25em var(--glow-color);
                }
            `}</style>

            <hr className="flex mt-[10%] max-w-full flex-grow bg-gradient-to-r from-black via-[#CCCCCC50] to-black" />

        </section>
    );
};

export default Sponsors;