
import Image from "next/image";
import projectcard from "../public/projectcard.svg";
import brochurecard from "../public/brochure.svg";
import projectbanner from "../public/projectbanner.svg";
import projectmodal from "../public/projectmodal.svg";
import { useState, useMemo, useRef, useEffect } from "react";
import type { MouseEvent } from "react";
import videos from "../data/videos.json";

interface VideoResource {
  title: string;
  creator: string;
  desc: string;
  videoUrl: string;
  videoId: string;
}

const videoResources = videos as unknown as VideoResource[];

// --------------------------------------------------
// VIDEO CARD
// --------------------------------------------------

const VideoCard = ({ video }: { video: VideoResource }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isOverflowing, setIsOverflowing] = useState(false);

  const titleRef = useRef<HTMLSpanElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  const handleBackdropClick = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      closeModal();
    }
  };

  useEffect(() => {
    const checkOverflow = () => {
      if (titleRef.current && containerRef.current) {
        const isTextOverflowing =
          titleRef.current.scrollWidth >
          containerRef.current.clientWidth;

        setIsOverflowing(isTextOverflowing);
      }
    };

    checkOverflow();
    window.addEventListener("resize", checkOverflow);

    return () => {
      window.removeEventListener("resize", checkOverflow);
    };
  }, [video.title]);

  return (
    <div className="relative w-full min-w-0 project-card-wrapper">
      <Image
        className="block w-full h-auto backdrop-blur"
        src={projectcard}
        alt="video card"
      />

      {/* Video title */}
      <div
        ref={containerRef}
        className="absolute top-[4%] left-[10%] w-[80%] h-[10%] font-chakra text-scale-60 text-center text-brand project-title-container"
      >
        <span
          ref={titleRef}
          className={`project-title-text ${
            isOverflowing ? "overflow-text" : ""
          }`}
          data-text={video.title.toUpperCase()}
        >
          {video.title.toUpperCase()}
        </span>
      </div>

      {/* Creator */}
      <div className="absolute top-[16%] left-[20%] w-[60%] font-chakra text-scale-30-2 text-center text-[#CADEFF] text-nowrap overflow-hidden">
        {video.creator.toUpperCase()}
      </div>

      {/* Video Thumbnail */}
      <div className="absolute top-[32%] left-[10%] w-[80%] h-[45%] overflow-hidden rounded-[calc(0.3*(1vw-4px)+3px)]">
        <img
          src={`https://img.youtube.com/vi/${video.videoId}/maxresdefault.jpg`}
          alt={video.title}
          className="w-full h-full object-contain cursor-pointer hover:scale-105 transition-transform duration-300"
          onClick={openModal}
          onError={(e) => {
            e.currentTarget.src = `https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`;
          }}
        />
      </div>

      {/* Watch Now */}
      <div
        className="absolute bottom-[0.75%] left-[0.75%] w-[48%] h-[16%] p-[2.5%] font-chakra text-scale-30-2 text-center text-brand text-nowrap overflow-hidden hover:scale-110 duration-700 cursor-pointer"
        onClick={openModal}
      >
        Watch Now
      </div>

      {/* Open in YouTube */}
      <a
        href={video.videoUrl}
        className="absolute bottom-[0.75%] left-[51.25%] w-[48%] h-[16%] p-[2.5%] font-chakra text-scale-30-2 text-center text-brand text-nowrap overflow-hidden hover:scale-110 duration-700 cursor-pointer"
        rel="noopener noreferrer"
        target="_blank"
      >
        Open in YouTube
      </a>

      {/* Video Modal */}
      {isOpen && (
        <div
          className="fixed z-50 inset-0 pt-20 bg-black bg-opacity-85 flex items-center justify-center backdrop-blur-[calc(0.1*(1vw-3.6px)+0.5px)] modal"
          onClick={handleBackdropClick}
        >
          <div className="relative w-[75%] max-w-[1200px]">
            <Image src={projectmodal} alt="video modal" />

            {/* Left sidebar */}
            <div
              className="absolute font-chakra text-brand top-[0%] left-[0%] w-[30.2%] h-[89%] p-[1.5%] text-center overflow-x-hidden overflow-y-auto scrollbar text-scale-20-4 flex flex-col justify-start gap-[4%]"
              style={{
                clipPath:
                  "polygon(10% 0, 100% 0, 100% 100%, 0 100%, 0 5%)",
              }}
            >
              <div className="text-scale-80">
                {video.title.toUpperCase()}
              </div>

              <div className="text-scale-60-2 w-full text-[#CADEFF]">
                {video.creator.toUpperCase()}
              </div>

              <pre className="text-scale-40 text-left px-5 mt-5 text-brand text-wrap break-words overflow-y-auto scrollbar flex-1">
                {video.desc}
              </pre>
            </div>

            {/* Open in YouTube */}
            <a
              href={video.videoUrl}
              rel="noopener noreferrer"
              target="_blank"
              className="absolute font-kleemax text-black bottom-[0%] left-[0%] w-[30%] py-[1.5%] h-[9%] text-center align-middle text-scale-15-1 hover:scale-105 duration-700"
            >
              OPEN IN YOUTUBE
            </a>

            {/* Video Player */}
            <div className="absolute top-0 left-[31.5%] w-[65.5%] h-[88%] m-[3%] pr-[3%] flex justify-center items-center flex-col gap-[3%]">
              <div className="w-[95%] justify-self-center self-center aspect-video rounded-lg overflow-hidden">
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${video.videoId}`}
                  title={video.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// --------------------------------------------------
// INFORMATION BROCHURE CARD
// --------------------------------------------------

const BROCHURE_URL =
  "https://drive.google.com/file/d/1AKNrIeS04q_sQKo-8eumly-EFOdtgqsr/view?usp=drive_link";

const BrochureCard = () => (
  <div className="relative w-full min-w-0 aspect-[550/364] project-card-wrapper z-10">
    <Image
      className="block h-full w-full"
      src={brochurecard}
      alt="information brochure card"
    />
    <a
      href={BROCHURE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="group absolute inset-0 flex min-h-0 flex-col items-center gap-y-[clamp(8px,1vw,14px)] overflow-hidden px-[8%] pt-[8%] pb-[10%] text-center transition-all duration-300 hover:drop-shadow-blue"
    >
      {/* Heading */}
      <h3 className="w-full shrink-0 text-balance font-kleemax text-brand text-[clamp(13px,3.8vw,20px)] leading-tight drop-shadow-blue">
        INFORMATION BROCHURE
      </h3>

      {/* Description */}
      <p className="mt-[1%] w-full max-w-[90%] shrink-0 text-balance font-chakra text-[#CADEFF] text-[clamp(12px,3vw,16px)] leading-tight">
        Everything you need to know about WoC, in one document.
      </p>

      {/* CTA */}
      <span className="mt-auto shrink-0 whitespace-nowrap rounded-lg border-[2px] border-brand bg-brand/20 px-[4%] py-[2%] font-chakra font-bold text-brand text-[clamp(12px,2.8vw,15px)] leading-tight group-hover:bg-brand/30 transition-all duration-300">
        Open Brochure &rarr;
      </span>
    </a>
  </div>
);

// --------------------------------------------------
// RESOURCES SECTION
// --------------------------------------------------

const Resources = () => {
  const TBA = false;

  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("title");

  // Filter and sort resources
  const filteredVideos = useMemo(() => {
    const filtered = videoResources.filter((video) => {
      const search = searchTerm.toLowerCase();

      return (
        video.title.toLowerCase().includes(search) ||
        video.creator.toLowerCase().includes(search)
      );
    });

    filtered.sort((a, b) => {
      switch (sortBy) {
        case "title":
          return a.title.localeCompare(b.title);

        case "creator":
          return a.creator.localeCompare(b.creator);

        default:
          return 0;
      }
    });

    return filtered;
  }, [searchTerm, sortBy]);

  return (
    <section
      className="w-full min-h-screen mx-auto pt-[10%] bg-black"
      id="resources"
    >
      {/* Section Heading */}
      <div className="px-[5%]">
        <div className="relative text-center text-brand font-kleemax text-scale-50 drop-shadow-blue">
          RESOURCES

          <div className="-z-10 w-[25%] absolute left-[50%] top-0 translate-x-[-50%] translate-y-[-40.5%]">
            <Image
              className="mx-auto w-full"
              src={projectbanner}
              alt="resources banner"
            />
          </div>
        </div>

        {/* Search and Sort */}
        {videoResources.length > 1 && (
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-stretch sm:items-center justify-end mt-10 mb-2 relative z-10 px-4 sm:px-0">
            <input
              type="text"
              placeholder="Search by title or creator"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 sm:px-6 py-3 bg-black border-[2px] border-brand rounded-lg text-brand font-chakra text-[14px] sm:text-[18px] focus:outline-none focus:border-[#CADEFF] w-full sm:w-[300px] appearance-none"
            />

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 sm:px-6 py-3 bg-black border-[2px] border-brand rounded-lg text-brand font-chakra text-[14px] sm:text-[18px] focus:outline-none focus:border-[#CADEFF] w-full sm:w-auto"
            >
              <option value="title">Sort by title</option>
              <option value="creator">Sort by creator</option>
            </select>

            {(searchTerm || sortBy !== "title") && (
              <button
                onClick={() => {
                  setSearchTerm("");
                  setSortBy("title");
                }}
                className="px-4 sm:px-6 py-3 bg-brand/20 hover:bg-brand/30 text-brand border-[2px] border-brand rounded-lg font-chakra text-[14px] sm:text-[18px] transition-all duration-300 w-full sm:w-auto"
              >
                Clear
              </button>
            )}
          </div>
        )}
      </div>

      {/* Resources Grid */}
      {TBA ? (
        <div className="pt-[5%] flex w-full justify-center text-brand drop-shadow-blue font-kleemax text-scale-40 font-semibold">
          TO BE ANNOUNCED
        </div>
      ) : (
       <div className="w-full px-[5%] py-[3%] grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),300px))] justify-center gap-6 items-start">
          {/* Brochure is always the first card */}
          <BrochureCard />

          {/* All video cards are added automatically */}
          {filteredVideos.map((video) => (
            <VideoCard key={video.videoId} video={video} />
          ))}

          {/* No search results */}
          {videoResources.length > 0 && filteredVideos.length === 0 && (
            <div className="col-span-full w-full text-center py-12 text-brand font-chakra text-scale-20">
              No video resources found matching your criteria...
            </div>
          )}
        </div>
      )}

      {/* Bottom Divider */}
      <hr className="flex mt-[10%] w-full flex-grow bg-gradient-to-r from-black via-[#CCCCCC50] to-black" />
    </section>
  );
};

export default Resources;
