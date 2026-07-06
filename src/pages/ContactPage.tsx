import ContactCta from '@/components/sections/contact/ContactCta';
import FeaturesImageBento from '@/components/sections/features/FeaturesImageBento';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function ContactPage() {
  return (
    <>
  <div id="contact-page" data-section="contact-page">
    <SectionErrorBoundary name="contact-page">
          <ContactCta
      tag="Inquiry"
      text="Tell us what you need. We'll be in touch within 24 hours."
      primaryButton={{
        text: "Contact Us Now",
        href: "mailto:reachdesignlabsco@gmail.com",
      }}
      secondaryButton={{
        text: "Back Home",
        href: "/",
      }}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="product" data-section="product">
    <SectionErrorBoundary name="product">
          <FeaturesImageBento
      tag="Our Commitment"
      title="Why Choose Us?"
      description="Transparency and clarity in every interaction."
      textAnimation="slide-up"
      items={[
        {
          title: "Direct Communication",
          description: "No account managers, talk directly to the builder.",
          imageSrc: "http://img.b2bpic.net/free-photo/advisor-agent-typing-management-strategy-analyzing-company-statistics-working-overhours-startup-office-executive-manager-brainstorming-ideas-marketing-project-business-concept_482257-63803.jpg",
        },
        {
          title: "Transparent Pricing",
          description: "Fixed packages, no hidden costs.",
          imageSrc: "http://img.b2bpic.net/free-photo/startup-plan-business-goals-diagram_53876-124321.jpg",
        },
        {
          title: "Rapid Response",
          description: "We value your time.",
          imageSrc: "http://img.b2bpic.net/free-photo/worker-providing-live-chat-support-typing-keyboard-handling-clients-complaints-call-center-agent_482257-136069.jpg",
        },
        {
          title: "Post-Launch Care",
          description: "We ensure your site thrives.",
          imageSrc: "http://img.b2bpic.net/free-photo/future-forecast-imagine-innovation-plan-progress-concept_53876-13769.jpg",
        },
        {
          title: "Data-Driven Design",
          description: "Decisions based on performance metrics.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-modern-laptop-with-rate-charts-display-while-man-woman-working-business-project-design-computer-screen-with-data-chart-information-finance-analysis-desk_482257-40065.jpg",
        },
        {
          title: "Collaboration",
          description: "You are part of the process.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-businesswoman-her-colleagues-brainstorming-while-using-desktop-pc-office_637285-2664.jpg",
        },
        {
          title: "Scalability",
          description: "Built to grow as you grow.",
          imageSrc: "http://img.b2bpic.net/free-photo/ui-ux-representations-with-smartphone_23-2150201876.jpg",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
