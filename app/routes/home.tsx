import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";
import type { JSX, ReactElement } from "react";
import kioskLineImg from "../assets/kiosk-line.png";
import kioskMenuImg from "../assets/kiosk-menu.png";
import kioskScanImg from "../assets/kiosk-scan.png";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

function Heading() {
  return (
    <h1
      className="px-3 mt-3 mb-6 border-y text-5xl font-bold [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-300/.8),transparent)1] md:text-6xl"
      data-aos="zoom-y-out"
      data-aos-delay={150}
    >
      The kiosk management app <br className="max-lg:hidden" />
      you're looking for
    </h1>
  );
}

function Container(props: { children: ReactElement | ReactElement[] }) {
  return (
    <div className="w-full bg-white flex flex-col items-center">
      {props.children}
    </div>
  );
}

function ImageSection() {
  return (
    <div className="flex flex-row gap-7 w-full h-full lg:h-[600px] overflow-hidden items-start justify-center">
      <img src={kioskLineImg} className="h-[850px]" />
      <img src={kioskMenuImg} className="h-[850px]" />
    </div>
  );
}

function Navbar() {
  return (
    <div className="h-10 bg-zinc-800 w-full text-white flex flex-row gap-6 items-center py-5 px-6 antialiased text-sm font-semibold">
      <div>PT Pranaga Abi Sentosa</div>
      <div>Log in</div>
      <div>Sign up</div>
      <div>Pricing</div>
      <div>About</div>
    </div>
  );
}

function Heading2() {
  return (
    <>
      <h1
        className="text-white mt-9 px-3 mb-6 text-5xl font-bold md:text-6xl"
        data-aos="zoom-y-out"
        data-aos-delay={150}
      >
        Frictionless setup, no installs <br className="max-lg:hidden" />
        for your users.
      </h1>
      <p className="px-3 text-white">
        Fast user onboarding, only need to go to URL or scan a QR code, no need
        to install an app to be able to onboard.
        <br className="max-lg:hidden" />
        The app is build around web standard PWA (Progressive Web Apps)
        <br className="max-lg:hidden" />
        so that users can onboard through the web without having to install an
        app that adds friction to customers.
      </p>
    </>
  );
}

function ImageSection2() {
  return (
    <div className="mt-6 flex flex-row gap-7 w-full h-full lg:h-[600px] overflow-hidden items-start justify-center">
      <img src={kioskScanImg} className="h-[850px]" />
      <img src={kioskMenuImg} className="hidden md:block h-[850px]" />
    </div>
  );
}

function ImageSection3() {
  return (
    <div className="mt-6 flex flex-row gap-7 w-full h-full lg:h-[600px] overflow-hidden items-start justify-center">
      <img src={kioskScanImg} className="h-[850px]" />
      <img src={kioskLineImg} className="hidden md:block h-[850px]" />
    </div>
  );
}

function Heading3() {
  return (
    <>
      <h1
        className="px-3 mb-6 border-y text-5xl font-bold [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-300/.8),transparent)1] md:text-6xl mt-6"
        data-aos="zoom-y-out"
        data-aos-delay={150}
      >
        Seamlessly manage your <br className="max-lg:hidden" /> business
      </h1>
      <p className="px-3">
        Manage the queue line of your kiosk seamlessly through the platform, and
        users can keep track of Queue sequence avoiding confusion
      </p>
    </>
  );
}

function Heading4() {
  return (
    <div className="py-32">
      <h1
        className="px-3 pb-3 text-5xl font-bold [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-300/.8),transparent)1] md:text-6xl mt-6"
        data-aos="zoom-y-out"
        data-aos-delay={150}
      >
        Contact us for your needs.
      </h1>
      <p className="px-3 pb-6">
        We can make specific requirement to fulfill your needs
      </p>
    </div>
  );
}

function Section2(props: { children: ReactElement | ReactElement[] }) {
  return (
    <div className="text-white bg-zinc-900 w-full flex flex-col items-center gap-3">
      {props.children}
    </div>
  );
}

export default function Home() {
  return (
    <Container>
      <Navbar />
      <Heading />
      <ImageSection />
      <Section2>
        <Heading2 />
        <ImageSection2 />
      </Section2>
      <Heading3 />
      <ImageSection3 />
      <Section2>
        <Heading4 />
      </Section2>
      <Navbar />
    </Container>
  );
}
