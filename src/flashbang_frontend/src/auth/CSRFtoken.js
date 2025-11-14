import React from "react";
import getCookie from "./cookie";

/**
 * Allows the CSRFToken to be accessed inside react forms.
 * @returns {Element} form accessible token element
 * @constructor
 */
const CSRFToken = () => {
    return (
        <input type="hidden" name="csrfmiddlewaretoken" value={getCookie('csrftoken')} />
    );
};

export default CSRFToken;