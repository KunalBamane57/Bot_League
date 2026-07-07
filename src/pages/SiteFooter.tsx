import facebook from "../assets/facebook.png";
import twitter from "../assets/twitter.png";
import instagram from "../assets/instagram.png";
import youtube from "../assets/youtube.png";
import { useScrollReveal } from "../hooks/useScrollReveal";

const quickLinksLeft = [
  "The Arena",
  "Episodes",
  "National Rankings",
  "Programs",
  "Rulebooks",
];

const quickLinksRight = [
  "Join the Team",
  "Sponsorships",
  "Help Center",
  "Contact Us",
  "Legal",
];

const socialIcons = [
  { icon: youtube, alt: "youtube" },
  { icon: instagram, alt: "instagram" },
  { icon: facebook, alt: "facebook" },
  { icon: twitter, alt: "twitter" },
]

function SiteFooter() {
  const linksReveal = useScrollReveal({ rootMargin: '0px 0px -20px 0px' })
  const socialReveal = useScrollReveal({ rootMargin: '0px 0px -20px 0px' })

  return (
    <footer className="border-t border-white/10 bg-black text-primary">
      <div className="section-divider" />
      <div className="mx-auto max-w-360 px-6 pb-10 pt-8 sm:px-8 lg:px-10 lg:pb-12 lg:pt-10">
        
        <div className="flex flex-col lg:flex-row md:flex-row sm:flex-row justify-between">
         
         <div
           ref={linksReveal.ref}
           className={`scroll-reveal-left ${linksReveal.isVisible ? 'visible' : ''}`}
         >
            <h2 className="mt-8 font-body sm:text-[20px] lg:text-[25px]">
              Quick Links
            </h2>
            <div className="mt-4 flex gap-16">
              <div>
                {quickLinksLeft.map((link) => (
                  <a key={link} href="#" className="block mt-2 text-white/55 transition-all duration-300 hover:text-accent hover:translate-x-1">
                    {link}
                  </a>
                ))}
              </div>
              <div>
                {quickLinksRight.map((link) => (
                  <a key={link} href="#" className="block mt-2 text-white/55 transition-all duration-300 hover:text-accent hover:translate-x-1">
                    {link}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div
            ref={socialReveal.ref}
            className={`flex flex-col items-start lg:items-center scroll-reveal-right ${socialReveal.isVisible ? 'visible' : ''}`}
          >
            <h2 className="mt-8 font-body sm:text-[20px] lg:text-[25px]">
              Social Media
            </h2>
            <div className="mt-4 flex gap-4">
              {socialIcons.map((social) => (
                <a key={social.alt} href="#" className="text-primary hover:text-accent transition-all duration-300 hover:scale-125 hover:-translate-y-1">
                  <img src={social.icon} alt={social.alt} className="h-6 w-6" />
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}

export default SiteFooter;
