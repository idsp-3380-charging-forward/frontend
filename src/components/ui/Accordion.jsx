"use client";

import { useState } from "react";
import {
    KeyboardArrowDown as KeyboardArrowDownIcon,
    KeyboardArrowRight as KeyboardArrowRightIcon,
} from "@mui/icons-material";

export default function Accordion({
    title,
    children,
    variant = "outlined",
    closeOnSelect = false,
}) {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className={`accordion accordion--${variant}`}>
            <button
                type="button"
                className="accordion__header"
                aria-expanded={isExpanded}
                onClick={() => setIsExpanded(!isExpanded)}>
                <span>{title}</span>

                {isExpanded ?
                    <KeyboardArrowDownIcon className="icon icon--chevron" />
                :   <KeyboardArrowRightIcon className="icon icon--chevron" />}
            </button>

            {isExpanded && (
                <div
                    className="accordion__content"
                    onClick={() => {
                        if (closeOnSelect) {
                            setIsExpanded(false);
                        }
                    }}>
                    {children}
                </div>
            )}
        </div>
    );
}
