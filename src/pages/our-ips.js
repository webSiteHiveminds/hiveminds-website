/* eslint-disable react-hooks/rules-of-hooks */
import Layout from "@/components/Layout";
import React from "react";
import {
  fadeIn,
  fadeUp,
  headingAnim,
  paraAnim,
  routeChangeTop,
} from "@/components/gsapAnimations";
import Hero from "@/components/Hero";
import Image from "next/image";
import img from "../../public/assets/images/ip/ips-hero-img.png";
import Metadata from "@/components/Metadata";
import { WebpageJsonLd } from "@/lib/json-ld";
import PrimaryButton from "@/components/Button/PrimaryButton";

const metadata={
  title:"HiveMinds: Innovative Digital Marketing Tools for Brand Growth",
  metaDescription:"Explore HiveMinds' proprietary tools like FeedX, Wizual, OptiMMMix, BidSmart, and HiveSight, designed to optimize digital campaigns and drive brand growth.",
  path:"our-ips",
  img:"homepage.png",
    date_published: "2025-03-21T00:00",
    date_modified: "2026-12-14T00:00",
}
const ips = () => {
  headingAnim();
  paraAnim();
  fadeUp();
  fadeIn();
   routeChangeTop()
  return (
    <>
    <Metadata metadata={metadata}/>
    <WebpageJsonLd metadata={metadata}/>
      <Layout>
        <Hero
          title1={"Our"}
          title2={"IPs"}
          para={
            "Our data suite empowers brands by turning complex data into clear, actionable insights. Our integrated tools optimize digital campaigns, driving growth and efficiency at every step."
          }
          img={img}
        />
        <main>
          <section className="w-screen h-full py-[5vw]">
            <div className="container-lg text-center flex items-center justify-center  h-full mobile:text-left tablet:items-start tablet:justify-start">
              <div className="w-[75%] text-center mobile:text-left mobile:w-full tablet:text-left tablet:w-[90%]">
                <p data-para-anim className="content py-[1vw]">
                  Unlock the full potential of your data with HiveMinds&apos;
                  innovative tools. FeedX offers seamless catalog management for
                  D2C brands, Wizual uses AI and ML to extract rapid image
                  insights, and OptiMMMix brings Media Mix Modeling to find value
                  beyond click attribution. BidSmart manages real-time bidding,
                  and LeadX focuses teams on high-potential prospects.
                </p>
                <p data-para-anim className="content py-[1vw]">
                  Milap unlocks city-level quick-commerce insights, HiveSight
                  unifies marketing data into one dashboard, PixelProof checks
                  creatives before they go live, and BrandFingerprint decodes your
                  audience for sharper targeting.
                </p>
              </div>
            </div>
          </section>
          <section className="w-screen h-full py-[2vw] pb-[10vw] mobile:pb-[15%]">
            <div className="container-lg w-full h-full flex flex-wrap gap-y-[5vw] justify-between mobile:flex-col">
              {ip.map((item, index) => (
                // Outer div: width + scroll fade-in (GSAP sets its transform). Inner div: the card and its hover lift.
                <div key={index} className="w-[48%] fadeup mobile:w-full tablet:w-full">
                <div
                  className="group h-full py-[2vw] min-h-[55vw] pb-[5vw] rounded-[1.5vw] flex-col flex items-start shadow-lg px-[1.9vw] transition-all duration-500 hover:-translate-y-[0.4vw] hover:shadow-2xl mobile:min-h-0 mobile:shadow-md mobile:rounded-[4.5vw] mobile:px-[3vw] mobile:pt-[3vw] mobile:hover:translate-y-0 tablet:min-h-0 tablet:px-[3vw] tablet:py-[3vw] tablet:rounded-[3vw]"
                >
                  {/* shrink-0 keeps every logo box the same height, however long the text is.
                      A tool with no logo yet keeps the empty space on desktop (so titles in the row line up)
                      and drops it on tablet and mobile, where cards are stacked. */}
                  <div className={`w-full h-[30vw] shrink-0 pb-[2vw] mobile:h-[50vw] tablet:h-[45vw] ${item.img ? "" : "invisible mobile:hidden tablet:hidden"}`}>
                    {item.img && (
                      <div className="w-full h-full overflow-hidden rounded-[1.2vw] mobile:rounded-[3vw] tablet:rounded-[3vw]">
                        <Image
                          src={item.img}
                          width={790}
                          height={1090}
                          alt={`${item.title} logo`}
                          className="fadein w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                    )}
                  </div>
                  <div className="tablet:px-[1vw]">
                    {/* The site only has Avenir up to medium (500), so font-bold alone looks unchanged.
                        The thin text stroke makes the product name visibly bold. */}
                    <h2 className="text-[2.8vw] font-bold [-webkit-text-stroke:0.025em_currentColor] headingAnim mobile:text-[6.5vw] tablet:text-[4vw]">
                      {item.title}
                    </h2>
                    <p
                      className="content tracking-wide para py-[1vw] fadeup tablet:w-[90%] "
                      dangerouslySetInnerHTML={{ __html: item.para }}
                    />
                  </div>
                </div>
                </div>
              ))}
            </div>
          </section>
          <section className="w-screen pb-[8vw] mobile:pb-[15%]">
            <div className="container-lg">
              <div className="rounded-[1.5vw] bg-[#F1F1F1] px-[4vw] py-[4vw] flex items-center justify-between gap-[3vw] fadeup mobile:flex-col mobile:items-start mobile:rounded-[4.5vw] mobile:px-[6vw] mobile:py-[10vw] mobile:gap-[8vw] tablet:rounded-[3vw] tablet:px-[5vw] tablet:py-[6vw]">
                <h2 className="heading-2 headingAnim w-[60%] mobile:w-full mobile:text-[9vw] tablet:text-[5vw]">
                  See these tools <span className="blue-text">in action</span>
                </h2>
                <PrimaryButton text="Talk to us" href="/contact-us" />
              </div>
            </div>
          </section>
        </main>
      </Layout>
    </>
  );
};

export default ips;

// Tools shown on /our-ips. Source: "Hiveminds Domestic Website | Blogs" sheet, "Tools page" tab (green rows only).
// Logos come from the approved Drive folder (cards built at 810x460 on #F1F1F1).
// QC Hive is green in the sheet but hidden on request (Dec 2026). Calyx is approved and calyx-logo.png is ready, but it has no copy yet.
// A tool with img: "" shows no logo box.
const ip = [
  {
    img: "/assets/images/ip/feedx-logo.png",
    title: "FeedX",
    para: "FeedX is a state-of-the-art catalog management solution developed by HiveMinds for D2C brands on Google and Facebook. It efficiently handles over 3 million SKUs daily with a proven record of zero ad disapprovals, refreshing entire product catalogs in just 20 minutes. This robust tool ensures your digital campaigns display accurate, up-to-date information, streamlining operations, reducing manual errors, and optimizing digital advertising for maximum impact and efficiency.",
  },
  {
    img: "/assets/images/ip/wizual-logo.png",
    title: "Wizual",
    para: "Wizual is an advanced image analysis solution by HiveMinds that leverages Machine Learning and Artificial Intelligence to transform visual data. By automating image scrutiny, Wizual rapidly extracts critical insights, eliminating manual review. This innovative tool provides actionable intelligence for optimizing creative strategies and enhancing campaign precision, enabling brands to quickly understand visual trends, optimize content, and gain a competitive edge in today’s dynamic digital marketplace.",
  },
  {
    img: "/assets/images/ip/optimmmix-logo.png",
    title: "OptiMMMix",
    para: "OptiMMMix is our Media Mix Modeling offering which enables brands to find value beyond click attribution. It analyzes media saturation levels, identifies effective channels, eliminates bias in decision-making, and delivers precise recommendations for media reallocation. This powerful solution enables brands to fine-tune their advertising strategies in real time, ensuring maximum efficiency, optimal ROI, and superior performance across all digital channels—unlocking unmatched efficiency in every campaign.",
  },
  {
    img: "/assets/images/ip/bidsmart-logo.png",
    title: "BidSmart",
    para: "BidSmart is an advanced bid optimization engine developed by HiveMinds that leverages near real-time data to manage cost-per-click and return on ad spend efficiently. By automating bid adjustments and eliminating manual processes, BidSmart ensures data-driven bidding on e- commerce platforms, maximizing campaign performance and ROI. It empowers brands to respond instantly to market changes, dynamically optimizing bids for the best possible outcomes. BidSmart delivers measurable efficiency and exceptional digital results at scale.",
  },
  {
    img: "/assets/images/ip/leadx-logo.png",
    title: "LeadX",
    para: "LeadX is a transformative tool that revolutionizes how businesses identify and prioritize high-value leads in a competitive market. By assigning scores based on demographics, behavior, and engagement, it streamlines the sales process and maximizes conversion rates. This data-driven approach ensures efficient resource allocation, eliminates wasted efforts, and empowers teams to focus on prospects with the greatest potential, driving revenue growth and propelling sales strategies to unprecedented heights. Experience measurable, sustainable growth through streamlined, optimized lead prioritization and conversion.",
  },
  {
    img: "/assets/images/ip/milap-logo.png",
    title: "Milap",
    para: "A quick-commerce market intelligence tool that unlocks granular, city-level category insights across leading quick-commerce platforms. It helps brands understand category penetration, competitive market share, and geographical growth opportunities to make informed commerce decisions.",
  },
  {
    img: "/assets/images/ip/hivesight-logo.png",
    title: "HiveSight",
    para: "An integrated marketing intelligence dashboard that unifies data across platforms and delivers customized views for different marketing stakeholders. It enables teams to track business performance, uncover emerging trends, and make faster, data-driven decisions.",
  },
  {
    img: "/assets/images/ip/pixelproof-logo.png",
    title: "PixelProof",
    para: "A cross-platform creative intelligence tool that evaluates creative readiness against platform-specific requirements and best practices across Google, Meta, Amazon, Flipkart, Snapchat, and more. It helps brands optimize creatives before deployment and maximize their advertising potential.",
  },
  {
    img: "/assets/images/ip/brandfingerprint-logo.png",
    title: "BrandFingerprint",
    para: "An audience intelligence tool that decodes a brand's customer profile by identifying overlaps across in-market, affinity, and interest-based audience segments. It enables sharper audience segmentation, more relevant targeting, and data-backed media planning across advertising platforms.",
  },
];
