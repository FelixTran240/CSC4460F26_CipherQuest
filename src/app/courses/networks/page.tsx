import LessonPage, { type LessonSlide } from "../_components/lesson-page";

const slides: readonly LessonSlide[] = [
  {
    number: "01",
    label: "The big idea",
    title: "Networks help devices talk.",
    text: "A network is a group of connected devices that can share information. Your home Wi-Fi might connect a laptop, tablet, and printer. The internet connects many networks around the world.",
    prompt: "Remember",
    answer: "A network connects devices so they can exchange information and use shared services.",
    color: "mint",
    choices: [
      "A group of connected devices that can share information.",
      "A single device that never communicates with anything else.",
      "A password that opens every website.",
    ],
    correctChoice: 0,
    feedback: "A network connects devices so they can exchange information or share services.",
    incorrectFeedback: "Look for the choice about connected devices sharing information.",
  },
  {
    number: "02",
    label: "Meet the router",
    title: "A router helps direct traffic.",
    text: "At home, a router connects your devices to the local network and helps send information between that network and the internet. It is like a careful traffic director, not the place where every website lives.",
    prompt: "Follow the route",
    answer: "A router helps information travel between networks and the right connected devices.",
    color: "peach",
    choices: [
      "The router helps direct information between your devices and other networks.",
      "The router reads every message and decides what it means.",
      "The router is the same thing as every website you visit.",
    ],
    correctChoice: 0,
    feedback: "A router directs network traffic so information can travel between connected networks.",
    incorrectFeedback: "A router helps direct traffic; it is not the website and does not understand every message.",
  },
  {
    number: "03",
    label: "Small packets",
    title: "Big messages travel in pieces.",
    text: "Information sent over a network is often split into smaller pieces called packets. Each packet carries information that helps it reach its destination. The receiving device puts the pieces back together.",
    prompt: "Packet idea",
    answer: "Packets are smaller pieces of information that travel across a network and are reassembled at the destination.",
    color: "lavender",
    choices: [
      "Packets are smaller pieces of information that can be reassembled at their destination.",
      "Each packet is a separate website.",
      "Packets make private passwords public.",
    ],
    correctChoice: 0,
    feedback: "Packets carry smaller pieces of information that are put back together at the destination.",
    incorrectFeedback: "Packets are pieces of a message, not complete websites or passwords.",
  },
  {
    number: "04",
    label: "Find a website",
    title: "Names are easier than numbers.",
    text: "People use names such as example.com to visit websites. The Domain Name System, or DNS, helps find the numerical network address linked to a name, much like looking up a contact before calling.",
    prompt: "Name lookup",
    answer: "DNS helps devices find the network address for a website name.",
    color: "blue",
    choices: [
      "DNS checks whether a website is kind and trustworthy.",
      "DNS helps find the network address linked to a website name.",
      "DNS is a password that lets you enter any network.",
    ],
    correctChoice: 1,
    feedback: "DNS helps translate a human-friendly website name into an address devices can use.",
    incorrectFeedback: "DNS helps find an address. It does not certify that a website is safe or act as your password.",
  },
  {
    number: "05",
    label: "A safer connection",
    title: "HTTPS protects information in transit.",
    text: "When a site uses HTTPS, the connection between your browser and that site is encrypted while information travels. This helps protect information from being read in transit, but it does not prove that the site itself is honest.",
    prompt: "Look closely",
    answer: "HTTPS protects a connection; still check that the website address is the real one you intended to visit.",
    color: "mint",
    choices: [
      "A lock symbol proves that every offer on the site is honest.",
      "HTTPS helps protect information in transit, but I should still check the site address.",
      "HTTPS means I should share private information with anyone who asks.",
    ],
    correctChoice: 1,
    feedback: "HTTPS is useful protection for a connection, but it is not a guarantee that a site is trustworthy.",
    incorrectFeedback: "A protected connection is not the same as a trustworthy website. Check the address and think before sharing.",
  },
  {
    number: "06",
    label: "Packet Path Finder",
    title: "Choose a safer route.",
    text: "You are at a library and want to sign in to a school account. Several Wi-Fi names appear, including one you do not recognize that asks you to install a helper app. Decide what to do before connecting.",
    prompt: "Make the call",
    answer: "Use a network approved by the library or school, do not install an unexpected app, and ask a trusted adult if unsure.",
    color: "peach",
    choices: [
      "Join the unknown network and install its app because it promises faster Wi-Fi.",
      "Choose a network confirmed by the library or school, and ask for help if unsure.",
      "Enter the school password on every network name until one works.",
    ],
    correctChoice: 1,
    feedback: "Use a network confirmed by a trusted source. Never install unexpected software or enter credentials into unknown prompts.",
    incorrectFeedback: "An unknown network or surprise install prompt is a reason to pause. Confirm the network with staff or a trusted adult.",
  },
  {
    number: "07",
    label: "Take it with you",
    title: "Trace the journey, not just the screen.",
    text: "When you open a website, your device uses a network connection, sends packets toward the service, and receives information back. Routers help direct the traffic, DNS helps find the address, and HTTPS can protect the connection.",
    prompt: "Teach it back",
    answer: "Devices, packets, routers, DNS, and protected connections each have a part in a web journey.",
    color: "lavender",
  },
] as const;

export default function NetworksLesson() {
  return (
    <LessonPage
      courseSlug="networks"
      challengeSlug="packet-path"
      nextChallengeHref="/courses/encryption"
      nextChallengeTitle="Intro to encryption"
      assessmentHref="/courses/networks/quiz"
      assessmentLabel="Take the network check"
      heading={<>Network<br /><em>journeys.</em></>}
      summary="Follow how devices connect, how packets travel, how routers and DNS help, and what HTTPS can—and cannot—promise."
      slides={slides}
    />
  );
}
