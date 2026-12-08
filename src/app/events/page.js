"use client";

import "../globals.css";
import { useState } from "react";
import Accordion from "../../components/ui/Accordion";
import { Box } from "@mui/material";
import Link from "next/link";
import { ArrowForward as ArrowForwardIcon } from "@mui/icons-material";

export default function EventsPage() {
    const [eventType, setEventType] = useState("All Events");

    return (
        <>
            <Box
                sx={{
                    backgroundImage: 'url("/backgrounds/events header.png")',
                    backgroundSize: "cover",
                    backgroundPosition: "center 65%",
                    backgroundRepeat: "no-repeat",
                    width: "100%",
                    minHeight: { xs: 300, md: 450 },
                }}
            />

    return (
        <div className="container">
            {/* Breadcrumbs */}
            <div className="container">
                <nav
                    className="breadcrumbs"
                    aria-label="breadcrumb">
                    <a
                        href="/"
                        className="link">
                        Home
                    </a>

                    <span className="breadcrumbs__separator">/</span>

                    <span
                        className="breadcrumbs__current"
                        aria-current="page">
                        Events
                    </span>
                </nav>

                {/* Header Section */}
                <section>
                    <h1 className="page-title">Charging Forward events</h1>

                    <p className="body-text">
                        Charging Forward is visiting communities across British
                        Columbia and the Yukon to help people learn more about
                        electric vehicles and charging.
                    </p>

                    <p className="body-text">
                        Our events offer hands-on opportunities to explore EVs,
                        try charging, ask questions, and get practical, unbiased
                        information about topics such as range, winter driving,
                        charging and costs. Whether you're considering an EV or
                        simply curious, come talk with us and experience
                        electric driving for yourself.
                    </p>
                </section>

                {/* Events Section */}
                <section className="stack">
                    <Accordion
                        title={eventType}
                        variant="solid"
                        closeOnSelect={true}>
                        <button
                            type="button"
                            className="accordion__option"
                            onClick={() => setEventType("All Events")}>
                            All Events
                        </button>

                        <button
                            type="button"
                            className="accordion__option"
                            onClick={() => setEventType("Upcoming Events")}>
                            Upcoming Events
                        </button>

                        <button
                            type="button"
                            className="accordion__option"
                            onClick={() => setEventType("Past Events")}>
                            Past Events
                        </button>
                    </Accordion>

                    {/* Deroche */}
                    <article>
                        <Accordion title="Deroche, BC - October 31">
                            <div className="content body-text--small text-secondary">
                                <p>
                                    Saturday, October 31, 10 am - 4 pm Deroche
                                    Community, 41350 Lougheed Highway A free
                                    afternoon with free hot dogs, and a chance
                                    to get behind the wheel of an electric
                                    vehicle.
                                </p>

                                <p>Come by to:</p>

                                <ul>
                                    <li>
                                        Test drive an EV and see how it feels on
                                        the road
                                    </li>
                                    <li>
                                        Try charging one and see how simple it
                                        can be.
                                    </li>
                                    <li>
                                        Ask your questions about winter driving,
                                        range, charging, costs and more.
                                    </li>
                                    <li>
                                        Get practical, unbiased information
                                        about EVs and what makes sense for life
                                        in Canada No sales pitch. Just a fun,
                                        free afternoon and a chance to
                                        experience an EV for yourself.
                                    </li>
                                </ul>
                            </div>
                        </Accordion>
                    </article>

                    {/* Whitehorse */}
                    <article>
                        <Accordion title="Whitehorse, Yukon - September 12">
                            <div className="body-text--small text-secondary">
                                <p>
                                    Live music. Free hot dogs. Free EV test
                                    drives. And free admission to the Yukon
                                    Transportation Museum! Join us September 12
                                    from 12-5 pm at the Yukon Transportation
                                    Museum for a free afternoon with live music
                                    from local favourite Kevin Barr, free hot
                                    dogs, and a chance to get behind the wheel
                                    of an electric vehicle. If you've been
                                    wondering whether an EV could work for
                                    you—or how they handle northern roads,
                                    winters and distances—this is your chance to
                                    find out for yourself.
                                </p>

                                <p>Come by to:</p>

                                <ul>
                                    <li>
                                        Test drive an EV and see how it feels on
                                        the road
                                    </li>
                                    <li>
                                        Try charging one and see how simple it
                                        can be.
                                    </li>
                                    <li>
                                        Ask your questions about winter driving,
                                        range, charging, costs and more.
                                    </li>
                                    <li>
                                        Get practical, unbiased information
                                        about EVs and what makes sense for life
                                        in the North.
                                    </li>
                                </ul>

                                <p>
                                    And while you're there, enjoy free admission
                                    to the Yukon Transportation Museum for
                                    Charging Forward event attendees.
                                </p>

                                <p className="bold">
                                    📅 Saturday, September 12 | 12-5 pm 📍 Yukon
                                    Transportation Museum, 30 Electra Crescent,
                                    Whitehorse
                                </p>

                                <p>
                                    No sales pitch. Just a fun, free afternoon
                                    and a chance to experience an EV for
                                    yourself. Come for the music and hot dogs.
                                    Stay to take an EV for a drive.
                                </p>
                            </div>
                        </Accordion>
                    </article>

                    {/* Dawson Creek */}
                    <article>
                        <Accordion title="Dawson Creek, BC - July 12">
                            <div className="body-text--small text-secondary">
                                <p className="bold">
                                    A little rain didn't stop the fun at the
                                    Mile Zero Cruisers' 30th Annual Summer
                                    Cruise in Dawson Creek on July 12!
                                </p>

                                <p>
                                    The Charging Forward team was there with
                                    electric vehicles for free test drives and
                                    plenty of opportunities to talk EVs.
                                    Visitors stopped by to ask questions about
                                    everything from winter driving and range to
                                    charging and the practical realities of
                                    owning an EV in northern BC. Thanks to
                                    everyone who came out to take a test drive,
                                    have a conversation, and learn more about
                                    electric vehicles, and to the Mile Zero
                                    Cruisers for having us!
                                </p>
                            </div>
                        </Accordion>
                    </article>

                    {/* Prince George */}
                    <article>
                        <Accordion title="Prince George, BC - May 30">
                            <div className="body-text--small text-secondary">
                                <p className="bold">
                                    We had a great day in Prince George on May
                                    30, joining the Prince George EV Association
                                    at WALK PG, part of Wild About Lheidli
                                    T'enneh 2026!
                                </p>

                                <p>
                                    The Charging Forward team was at the Railway
                                    Museum site, where visitors had the chance
                                    to take free EV test drives, check out
                                    different electric vehicles, and get
                                    practical answers to their questions. There
                                    were lots of great conversations about
                                    charging, range, winter driving, costs, and
                                    what it's really like to own an EV in
                                    northern BC. Thanks to everyone who stopped
                                    by, took a test drive, and talked EVs with
                                    us — and to the Prince George EV Association
                                    for joining us!
                                </p>
                            </div>
                        </Accordion>
                    </article>

                    {/* Terrace */}
                    <article>
                        <Accordion title="Terrace, BC - May 8">
                            <div className="body-text--small text-secondary">
                                <p className="bold">
                                    Charging Forward kicked off its northern BC
                                    events in Terrace at the Regional Career
                                    Expo & Forum on May 8!
                                </p>

                                <p>
                                    Visitors stopped by to get behind the wheel
                                    for a free EV test drive, try charging an
                                    EV, and see firsthand how electric vehicles
                                    can fit into everyday life. We had lots of
                                    conversations about range, winter driving,
                                    charging, costs, and what EV ownership looks
                                    like in northern communities. Thanks to
                                    everyone who stopped by to ask questions,
                                    try out an EV, and share their experiences
                                    with us!
                                </p>
                            </div>
                        </Accordion>
                    </article>
                </section>

                {/* Keep Learning Section */}
                <section>
                    <h2 className="section-title">
                        Keep learning in the meantime
                    </h2>

                    <div className="stack">
                        <a
                            href="/zevs-101"
                            className="button button--secondary">
                            Explore ZEVs 101
                            <ArrowForwardIcon className="icon icon--arrow" />
                        </a>

                        <a
                            href="/charging-basics"
                            className="button button--secondary">
                            Explore Charging Basics
                            <ArrowForwardIcon className="icon icon--arrow" />
                        </a>

                        <a
                            href="/community-perks"
                            className="button button--secondary">
                            Community Perks
                            <ArrowForwardIcon className="icon icon--arrow" />
                        </a>
                    </div>
                </section>
            </div>
        </>
    );
}
