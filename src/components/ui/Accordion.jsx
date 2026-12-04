"use client";

import { useState } from "react";

export default function Accordion({
    title,
    children,
    variant = "outlined",
    closeOnSelect = false,
}) {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className={`accordion ${variant}`}>
            <button
                type="button"
                className="accordion__header"
                aria-expanded={isExpanded}
                onClick={() => setIsExpanded(!isExpanded)}>
                <span>{title}</span>

                <img
                    src={
                        isExpanded ?
                            "/icons/chevron-down.svg"
                        :   "/icons/chevron-right.svg"
                    }
                    className="icon icon--chevron"
                    alt=""
                />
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
