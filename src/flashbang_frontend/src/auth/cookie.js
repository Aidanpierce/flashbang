import React from 'react';
/**
 * Function to get the cookie. Used to get the csrftoken.
 * @param name 'csrftoken' usually
 * @returns {null} the token
 */
export default function getCookie(name) {
    let cookieValue = null;
    // console.log(`GetCookie called: cookie recv is ${document.cookie} and document recv is ${document}`)
    if (document.cookie && document.cookie !== '') {
        console.log("cookies found")
        let cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            let cookie = cookies[i].trim();
            if (cookie.substring(0, name.length + 1) === (name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
            // if (i === cookies.length - 1) {
            //     console.log("cookie name never found?")
            // }
        }
    }
    return cookieValue;
}