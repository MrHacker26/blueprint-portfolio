import type { Experience } from "@/types/content";

export const experience: Experience[] = [
  {
    id: "prodios-labs",
    company: "Prodios Labs",
    role: "Software Developer II",
    start: "Mar 2023",
    end: "Present",
    location: "Dehradun, India",
    metrics: [
      { label: "Services", value: "1,000+" },
      { label: "Applications", value: "14M+" },
      { label: "Consumers", value: "1M+" },
      { label: "Projects", value: "4,000+" },
    ],
    stack: ["TypeScript", "Node.js", "NestJS", "React"],
    summary:
      "Software Developer II at Prodios Labs in Dehradun, India. I mentor 5 to 6 junior developers, review code across projects, and drive technical architecture decisions, including database schema design.",
    notes: [
      "Mentor 5 to 6 junior developers, review code across projects and drive technical architecture decisions, including database schema design.",
      "UWBS / Uttarajal: Built the BBPS integration for a state water billing microservices platform serving 1M+ consumers, enabling bill payments through UPI apps such as Google Pay and PhonePe.",
      "Develop billing and payment services for UWBS, which processes INR 60 to 100 lakh in daily payments across online and collection-center channels.",
      "Apuni Sarkar: Contributed from early development to Uttarakhand's citizen services portal (1,000+ services, 14M+ applications). Built APIs, a dynamic form builder and Ask Monal, a production RAG chatbot built with Qdrant and Vercel AI SDK. The platform received the National Award for e-Governance 2023 Silver. Implemented MongoDB indexes on nested location fields in form data to optimize district- and tehsil-level reporting for government officers.",
      "Owned Digital Uttarakhand end to end: built a unified officer dashboard aggregating live summaries from multiple government portals, including CM Helpline and eOffice, with NIC Parichay SSO.",
      "UCC Portal: Contributed from early development to India's first state-level Uniform Civil Code platform (500K+ registrations), implementing citizen and officer workflows, processes and certificate generation.",
      "MoRTH Dashboard: Built full-stack charts and data views for national highway projects (4,000+ projects), covering construction, FASTag, PUCC, land acquisition and related agency data feeds.",
    ],
  },
];
