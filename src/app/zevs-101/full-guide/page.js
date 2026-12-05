import Image from "next/image";
import AnchorLinks from "@/components/ui/AnchorLinks";
import "./guide.css"

const guideLinks = [
    { id: "panel1", label: "01 What's a ZEV?" },
    { id: "panel2", label: "02 How do EVs work?" },
    { id: "panel3", label: "03 Why choose electric?" },
    { id: "panel4", label: "04 Maintenance" },
    { id: "panel5", label: "05 Can I charge at home?" },
    { id: "panel6", label: "06 Plug-in hybrids" },
    
];

export default function ZevsFullGuidePage() {
  return (
    <div className="guide">
      <header className="guide__header">
        <Image
          src="/vectors/in-depthInfo.svg"
          alt="ZEV guide"
          width={150}
          height={150}
          className="guide__image"
        />
        <div className="guide__heading">
          <h1 className="guide__title">Your guide to ZEVs</h1>
          <p className="guide__intro">
            All the detail, in one place. Read in order or find the topic you need.
          </p>
        </div>
      </header>

      <AnchorLinks title="In this guide" links={guideLinks} />

      <div className="guide__sections">
        <section id="panel1" className="guide__section">
          <h2 className="guide__section-title">01 / What&apos;s a ZEV?</h2>
          <p className="guide__text">ZEV stands for &apos;Zero Emission Vehicle&apos;.</p>
          <p className="guide__text">And includes:</p>
          <ul className="guide__list">
            <li className="guide__list-item">Electric Vehicles (EVs)</li>
            <li className="guide__list-item">Plug-in Hybrids (PHEVs)</li>
            <li className="guide__list-item">Hydrogen Vehicles</li>
          </ul>
          <p className="guide__text">
            We&apos;ll mainly be discussing EVs with some discussion of PHEVs and not hydrogen as it
            remains a relatively difficult fuel to obtain, especially in remote and northern areas.
          </p>
        </section>

        <section id="panel2" className="guide__section">
          <h2 className="guide__section-title">02 / How do EVs work?</h2>
          <p className="guide__text">
            In some ways, they&apos;re more convenient than gas cars because generally, people charge
            them up at night or other times when they&apos;re not using them rather than having to stop
            and fuel them up as you would with a gas car. The exception to this is for long trips, when
            you need to stop at a fast charger to fuel up.
          </p>
        </section>

        <section id="panel3" className="guide__section">
          <h2 className="guide__section-title">03 / Why choose electric?</h2>
          <p className="guide__text">
            There are several reasons people choose to buy an EV. For some, it&apos;s an economic
            decision. EVs are cheaper to fuel and maintain.
          </p>
          <p className="guide__text">
            Gas prices have consistently risen over time, and recent crises haven&apos;t helped. BC has
            among the lowest electricity prices in North America, making EVs an even more attractive
            choice.
          </p>
          <p className="guide__text">
            For some, concern for the environment is a major motivation. EVs are better for the
            environment. No tailpipe means no harmful exhaust fumes.
          </p>
          <p className="guide__text">
            For others, reliability is a reason to choose electric. EVs have far fewer moving parts
            than a gas or diesel car, so there&apos;s less to go wrong.
          </p>
          <p className="guide__text">
            Early EVs did not have much range before they&apos;d need to be charged up. Today, most new
            EVs have 400+ kms of range, which is getting close to the same range as a gas car.
          </p>
          <p className="guide__text">
            Some choose EVs for their performance. EVs are fast and fun to drive.
          </p>
        </section>

        <section id="panel4" className="guide__section">
          <h2 className="guide__section-title">04 / Maintenance</h2>
          <p className="guide__text">
            EVs cost less to maintain than gas or diesel cars because they:
          </p>
          <ul className="guide__list">
            <li className="guide__list-item">Don&apos;t need oil changes</li>
            <li className="guide__list-item">Don&apos;t need tuneups</li>
            <li className="guide__list-item">Have no exhaust system</li>
            <li className="guide__list-item">Don&apos;t have a radiator & cooling system</li>
            <li className="guide__list-item">Have no transmission</li>
            <li className="guide__list-item">Use regenerative braking, so require fewer brake jobs</li>
          </ul>
          <p className="guide__text">
            Regular maintenance for an EV is mainly checking tire pressure, filling up the washer
            fluid, and remembering to plug it in.
          </p>
        </section>

        <section id="panel5" className="guide__section">
          <h2 className="guide__section-title">05 / Can I charge at home?</h2>
          <p className="guide__text">
            A major consideration to decide if an EV is right for you depends on whether you can
            charge at home.
          </p>
          <p className="guide__text">
            If you have a driveway or garage and have access to a standard electrical outlet, generally
            you are good to go. If not, an EV may still be right for you if you have access to a
            Level 2 charger at your workplace or at a public charger near where you live or work.
          </p>
          <p className="guide__text">
            If neither of those are options for you, a plug-in hybrid may be a better choice.
          </p>
        </section>

        <section id="panel6" className="guide__section">
          <h2 className="guide__section-title">06 / Plug-in hybrids</h2>
          <p className="guide__text">
            Plug-in hybrids (PHEVs) can make sense for people who aren&apos;t quite ready to switch over
            to a fully electric vehicle, or who don&apos;t have access to charging at home.
          </p>
          <p className="guide__text">
            PHEVs can give you the best of both worlds. You can fuel using electricity whenever you
            can to reduce your fuel costs, and use gas for long trips, or when charging isn&apos;t
            available.
          </p>
          <p className="guide__text">
            PHEVs typically have smaller batteries than EVs, so have less electric-only range. PHEVs
            are more complex than EVs and have all the maintenance issues of gas cars.
          </p>
        </section>
      </div>
    </div>
  );
}