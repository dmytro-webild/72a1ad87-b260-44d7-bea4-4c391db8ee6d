import AboutTextSplit from '@/components/sections/about/AboutTextSplit';
import TeamGlassCards from '@/components/sections/team/TeamGlassCards';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function AboutPage() {
  return (
    <>
  <div id="about-me" data-section="about-me">
    <SectionErrorBoundary name="about-me">
          <AboutTextSplit
      title="Our Story"
      descriptions={[
        "Founded by a seasoned strategist, Reach Design Labs was built to solve a simple problem: small businesses are tired of choosing between DIY templates and bloated, overpriced agencies.",
        "We believe that professional-grade brand strategy and development shouldn't be a luxury gatekept by large firms. We empower local businesses to reach further, faster.",
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="team-bio" data-section="team-bio">
    <SectionErrorBoundary name="team-bio">
          <TeamGlassCards
      tag="The Strategy Team"
      title="Meet the Minds Behind Reach"
      description="Small, nimble, and highly specialized."
      members={[
        {
          name: "Alex Rivers",
          role: "Brand Strategist",
          imageSrc: "http://img.b2bpic.net/free-photo/latino-hair-salon-owner-preparing-clients_23-2150286015.jpg",
        },
        {
          name: "Sam Chen",
          role: "Web Developer",
          imageSrc: "http://img.b2bpic.net/free-photo/image-corporate-woman-working-office-sitting-front-laptop-preparing-business_1258-194628.jpg",
        },
        {
          name: "Taylor Reed",
          role: "UI/UX Designer",
          imageSrc: "http://img.b2bpic.net/free-photo/authentic-small-youthful-marketing-agency_23-2150167411.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
