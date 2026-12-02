"use client";

import { useState } from "react";
import {
    KeyboardArrowRight as KeyboardArrowRightIcon,
    KeyboardArrowDown as KeyboardArrowDownIcon,
} from "@mui/icons-material";

export default function Accordion({ title, children }) {
    // false means the dropdown is closed
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className="accordion">
            <button
                type="button"
                className="accordion-header"
                aria-expanded={isExpanded}
                // when button clicked, calls setIsExpanded function and turns it false
                onClick={() => setIsExpanded(!isExpanded)}>
                <span className="accordion-title">{title}</span>

                {isExpanded ?
                    <KeyboardArrowDownIcon className="accordion-icon" />
                :   <KeyboardArrowRightIcon className="accordion-icon" />}
            </button>
            {/* if isExpanded is true, show the paragraph */}
            {isExpanded && <div className="accordion-content">{children}</div>}
        </div>
    );
}
