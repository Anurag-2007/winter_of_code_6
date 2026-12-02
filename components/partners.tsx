
import Image from 'next/image'
import partnercard from '../public/partner.svg'
import cps from "../data/partners.json";
import creatorcard from '../public/CreatorPartner.svg'
import creators from "../data/CreatorPartner.json";

interface Partner {
    name: string;
    link: string;
}

const partnerData: Partner[] = cps;
const creatorData: Partner[] = creators;

// COMMUNITY PARTNER CARD
const PartnerCard = ({ partner }: { partner: Partner }) => {
    const isLarge =
        partner.name === 'CodeRushX' ||
        partner.name === 'Linux Campus Club';

    const whiteBg = [
        "GDG JIS University",
    ].includes(partner.name);

    return (
        <a
            className="relative w-[45%] sm:w-[30%] gap-[2%] my-[2%] hover:scale-105 duration-700"
            href={partner.link}
            rel="noopener noreferrer"
            target="_blank"
        >
            <Image
                className="backdrop-blur"
                src={partnercard}
                alt=""
            />

            <div className="absolute top-[4%] left-[10%] w-[80%] font-chakra font-bold text-scale-40-4 text-center text-timeline text-nowrap overflow-hidden">
                {partner.name}
            </div>

            <div
                className={`absolute left-[50%] -translate-x-[50%] top-[28%] ${
                    partner.name.startsWith("GDG On Campus")
                        ? "w-[85%]"
                        : "w-[65%]"
                } h-[55%] items-center flex justify-center overflow-hidden ${
                    whiteBg ? "bg-white p-2" : ""
                }`}
            >
                <Image
                    src={`/partners/${partner.name}.png`}
                    className={`w-full h-full mx-auto object-contain ${
                        isLarge ? 'transform scale-150' : ''
                    }`}
                    width={isLarge ? 900 : 500}
                    height={isLarge ? 900 : 500}
                    alt={partner.name}
                />
            </div>
        </a>
    );
};


// CREATOR PARTNER CARD
const CreatorPartnerCard = ({ creator }: { creator: Partner }) => {
    return (
        <a
            className="relative w-[45%] sm:w-[30%] gap-[2%] my-[2%] hover:scale-105 duration-700"
            href={creator.link}
            rel="noopener noreferrer"
            target="_blank"
        >
            <Image
                src={creatorcard}
                alt=""
                className="backdrop-blur"
            />

            <div className="absolute top-[4%] left-[10%] w-[80%] font-chakra font-bold text-scale-40-4 text-center text-[#4ADE80] text-nowrap overflow-hidden">
                {creator.name}
            </div>

            <div className="absolute left-[50%] -translate-x-[50%] top-[28%] w-[65%] h-[55%] items-center flex justify-center overflow-hidden">
                <Image
                    src={`/creators/${creator.name}.png`}
                    className="w-full h-full mx-auto object-contain"
                    width={500}
                    height={500}
                    alt={creator.name}
                />
            </div>
        </a>
    );
};


// MAIN PARTNERS COMPONENT
const Partners = () => {
    const TBA = false;
    const CREATOR_TBA = true;

    return (
        <section
            className="w-full h-full mx-auto pt-[10%]"
            id="partners"
        >

            {/* COMMUNITY PARTNERS HEADING */}
            <div className="text-center text-partner font-kleemax text-scale-50 drop-shadow-red">
                COMMUNITY PARTNERS
            </div>


            {/* COMMUNITY PARTNER CONTENT */}
            {TBA ? (
                <div className="pt-[5%] flex w-full justify-center text-[#E2AA06] drop-shadow-red font-kleemax text-scale-40 font-semibold">
                    TO BE ANNOUNCED
                </div>
            ) : (
                <div className="w-full pt-[8%] px-[10%] sm:px-[5%] gap-[2%] flex justify-center flex-wrap">
                    {partnerData.map((partner, index) => (
                        <PartnerCard
                            key={index}
                            partner={partner}
                        />
                    ))}
                </div>
            )}


            {/* JOIN THE COMMUNITY BUTTON */}
            <div className="flex w-full justify-center mt-[5%] px-4">
                <a
                    href="https://forms.gle/JYchGpsm9vbtZYe17"
                    target="_blank"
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
                        JOIN THE COMMUNITY
                    </button>
                </a>
            </div>


            {/* CREATOR PARTNERS SECTION - AFTER JOIN BUTTON */}
            <div className="w-full text-center mt-[12%]">

                {/* GREEN GLOW HEADING */}
                <div
                    className="font-kleemax text-scale-50 text-[#4ADE80]"
                    style={{
                        textShadow: `
                            0 0 8px rgba(74, 222, 128, 0.7),
                            0 0 20px rgba(74, 222, 128, 0.5),
                            0 0 40px rgba(74, 222, 128, 0.3)
                        `,
                    }}
                >
                    CREATOR PARTNERS
                </div>


                {/* CREATOR PARTNER CONTENT */}
                {CREATOR_TBA ? (
                    <div className="pt-[5%] flex w-full justify-center text-[#4ADE80] font-kleemax text-scale-40 font-semibold">
                        COMING SOON
                    </div>
                ) : (
                    <div className="w-full pt-[8%] px-[10%] sm:px-[5%] gap-[2%] flex justify-center flex-wrap">
                        {creatorData.map((creator, index) => (
                            <CreatorPartnerCard
                                key={index}
                                creator={creator}
                            />
                        ))}
                    </div>
                )}

            </div>


            {/* BUTTON STYLING */}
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


            {/* BOTTOM DIVIDER */}
            <hr className="flex mt-[10%] w-full flex-grow bg-gradient-to-r from-black via-[#CCCCCC50]" />

        </section>
    );
}

export default Partners;
