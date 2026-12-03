"use client";

import { useState } from "react";
import { KeyboardArrowRight, KeyboardArrowDown } from "@mui/icons-material";

export default function Accordion({ title, children }) {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className="accordion">
            <button
                type="button"
                className="accordion__header"
                aria-expanded={isExpanded}
                onClick={() => setIsExpanded(!isExpanded)}>
                <span className="accordion__title">{title}</span>

                {isExpanded ?
                    <KeyboardArrowDown className="accordion__icon" />
                :   <KeyboardArrowRight className="accordion__icon" />}
            </button>

            {isExpanded && <div className="accordion__content">{children}</div>}
        </div>
    );
}
