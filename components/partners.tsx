
import Image from 'next/image';

import partnercard from '../public/partner.svg';
import creatorcard from '../public/CreatorPartner.svg';

import cps from '../data/partners.json';
import creators from '../data/CreatorPartner.json';

interface Partner {
    name: string;
    link: string;
}

interface CreatorPartner extends Partner {
    image: string;
}

const partnerData: Partner[] = cps;
const creatorData: CreatorPartner[] = creators;

// COMMUNITY PARTNER CARD
const PartnerCard = ({ partner }: { partner: Partner }) => {
    const isLarge =
        partner.name === 'CodeRushX' ||
        partner.name === 'Linux Campus Club' ||
        partner.name === 'Open Source Chandigarh';

    const whiteBg = 
    partner.name === 'GDG JIS University' ||
    partner.name === 'Open Source Chandigarh';

    return (
        <a
            href={partner.link}
            target="_blank"
            rel="noopener noreferrer"
            className="relative my-0 block w-full min-w-0 transition-transform duration-700 hover:scale-105"
        >
            <Image
                src={partnercard}
                alt=""
                className="h-auto w-full backdrop-blur"
            />

            <div className="absolute left-[10%] top-[4%] w-[80%] overflow-hidden text-center text-nowrap font-chakra font-bold text-scale-40-4 text-timeline">
                {partner.name}
            </div>

            <div
                className={`absolute left-1/2 top-[28%] flex h-[55%] -translate-x-1/2 items-center justify-center overflow-hidden ${
                    partner.name.startsWith('GDG On Campus')
                        ? 'w-[85%]'
                        : 'w-[65%]'
                } ${whiteBg ? 'bg-white p-2' : ''}`}
            >
                <Image
                    src={`/partners/${partner.name}.png`}
                    alt={partner.name}
                    width={isLarge ? 900 : 500}
                    height={isLarge ? 900 : 500}
                    className={`mx-auto h-full w-full object-contain ${
                        isLarge ? 'scale-150' : ''
                    }`}
                />
            </div>
        </a>
    );
};

// CREATOR PARTNER CARD
const CreatorPartnerCard = ({
    creator,
}: {
    creator: CreatorPartner;
}) => {
    return (
        <a
            href={creator.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${creator.name}'s profile`}
            className="group relative mx-auto block aspect-[402/502] w-full min-w-0 transition-transform duration-300 hover:scale-[1.02]"
        >
            {/* CARD BACKGROUND */}
            <Image
                src={creatorcard}
                alt=""
                className="absolute inset-0 block h-full w-full"
            />

            {/* CREATOR NAME */}
            <div className="absolute left-[5%] top-0 flex h-[14%] w-[90%] items-center justify-center overflow-hidden px-[3%] text-center font-chakra text-[clamp(10px,3vw,20px)] font-bold leading-tight text-[#4285F4]">
                <span className="block w-full truncate">
                    {creator.name}
                </span>
            </div>

            {/* CREATOR PHOTO */}
            <div className="absolute left-1/2 top-[28%] aspect-square w-[55%] -translate-x-1/2">
                {/* GREEN GLOW */}
                {/* <div className="absolute inset-0 scale-125 bg-[#4285F4]/50 blur-2xl" /> */}

                {/* PHOTO */}
                <div className="relative h-full w-full overflow-hidden rounded-[2px]">
                    <Image
                        src={creator.image}
                        alt={creator.name}
                        width={500}
                        height={500}
                        sizes="(max-width: 640px) 30vw, 10vw"
                        className="absolute inset-0 h-full w-full object-cover"
                    />
                </div>
            </div>
        </a>
    );
};

// MAIN PARTNERS COMPONENT
const Partners = () => {
    const TBA = false;
    const CREATOR_TBA = false;

    return (
        <section
            id="partners"
            className="mx-auto h-full w-full pt-10 sm:pt-[10%]"
        >
            {/* COMMUNITY PARTNERS HEADING */}
            <div className="text-center font-kleemax text-scale-50 text-partner drop-shadow-red">
                COMMUNITY PARTNERS
            </div>

            {/* COMMUNITY PARTNERS CONTENT */}
            {TBA ? (
                <div className="flex w-full justify-center pt-[5%] font-kleemax text-scale-40 font-semibold text-[#E2AA06] drop-shadow-red">
                    TO BE ANNOUNCED
                </div>
            ) : (
                <div className="mx-auto grid w-full max-w-[1200px] grid-cols-2 items-start justify-items-center gap-x-3 gap-y-5 px-3 pt-8 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-7 sm:px-[3%] sm:pt-[5%]">
                    {partnerData.map((partner) => (
                        <PartnerCard
                            key={partner.name}
                            partner={partner}
                        />
                    ))}
                </div>
            )}

            {/* JOIN THE COMMUNITY BUTTON */}
            <div className="relative z-10 mx-auto mt-9 mb-14 flex w-full justify-center px-5 sm:mt-10 sm:mb-16">
                <a
                    href="https://forms.gle/JYchGpsm9vbtZYe17"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glow-button inline-flex w-full max-w-[420px] items-center justify-center sm:w-auto"
                    style={{
                        '--glow-color': '#44A7F0',
                        '--glow-spread-color': 'rgba(68, 167, 240, 0.55)',
                        '--enhanced-glow-color': 'rgb(100, 186, 245)',
                        '--btn-color': 'rgb(25, 80, 120)',
                    } as React.CSSProperties}
                >
                    JOIN THE COMMUNITY
                </a>
            </div>

            {/* CREATOR PARTNERS SECTION */}
            <div className="relative z-0 mt-2 w-full text-center sm:mt-0">

                {/* HEADING */}
                <div
                    className="font-kleemax text-scale-50 text-[#4285F4]"
                    style={{
                        textShadow: `
                            0 0 8px #4285F4,
                            0 0 20px #223555,
                            0 0 40px #152a4a
                        `,
                    }}
                >
                    CREATOR PARTNERS
                </div>

                {/* CREATOR PARTNERS CONTENT */}
                {CREATOR_TBA ? (
                    <div className="flex w-full justify-center pt-[5%] font-kleemax text-scale-40 font-semibold text-[#4ADE80]">
                        COMING SOON
                    </div>
                ) : (
                    <div
                        className={`mx-auto grid w-full grid-cols-2 items-start justify-items-center gap-x-3 gap-y-6 px-3 pt-7 sm:gap-x-8 sm:gap-y-10 sm:px-[5%] sm:pt-[4%] ${
                            creatorData.length <= 2
                                ? 'max-w-[760px] sm:grid-cols-2'
                                : 'max-w-7xl sm:grid-cols-3'
                        }`}
                    >
                        {creatorData.map((creator) => (
                            <div
                                key={creator.name}
                                className={`w-full ${
                                    creatorData.length === 1
                                        ? 'max-w-[520px] justify-self-center'
                                        : ''
                                }`}
                            >
                                <CreatorPartnerCard creator={creator} />
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* BUTTON STYLING */}
            <style jsx>{`
                .glow-button {
                    position: relative;
                    z-index: 1;
                    border: 0.2em solid var(--glow-color);
                    padding: 0.95em 1.5em;
                    color: var(--glow-color);
                    font-size: 12px;
                    font-weight: bold;
                    font-family: 'Chakra Petch', sans-serif;
                    cursor: pointer;
                    background-color: var(--btn-color);
                    border-radius: 1em;
                    outline: none;
                    box-shadow:
                        0 0 1em 0.25em var(--glow-color),
                        0 0 4em 1em var(--glow-spread-color),
                        inset 0 0 0.74em 0.25em var(--glow-color);
                    text-shadow: 0 0 0.5em var(--glow-color);
                    text-align: center;
                    line-height: 1.25;
                    transition: all 0.3s;
                }

                @media (min-width: 640px) {
                    .glow-button {
                        padding: 1em 3em;
                        font-size: 15px;
                    }
                }

                .glow-button:hover {
                    color: var(--btn-color);
                    background-color: var(--glow-color);
                    box-shadow:
                        0 0 1em 0.25em var(--glow-color),
                        0 0 4em 2em var(--glow-spread-color),
                        inset 0 0 0.75em 0.25em var(--glow-color);
                }

                .glow-button:active {
                    box-shadow:
                        0 0 0.6em 0.25em var(--glow-color),
                        0 0 2.5em 2em var(--glow-spread-color),
                        inset 0 0 0.5em 0.25em var(--glow-color);
                }
            `}</style>

            {/* BOTTOM DIVIDER */}
            <hr className="mt-[10%] flex w-full flex-grow bg-gradient-to-r from-black via-[#CCCCCC50]" />
        </section>
    );
};

export default Partners;
