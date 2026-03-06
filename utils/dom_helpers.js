export function createElement(tag, classes = '', content = '') {
    const element = document.createElement(tag);
    if (classes) {
        element.className = classes;
    }
    if (content) {
        element.innerHTML = content;
    }
    return element;
}

export function getElement(id) {
    return document.getElementById(id);
}

export function querySelector(selector) {
    return document.querySelector(selector);
}

export function querySelectorAll(selector) {
    return document.querySelectorAll(selector);
}
