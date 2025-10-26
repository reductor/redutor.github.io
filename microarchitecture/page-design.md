# Technical Approach for Scrolly Story Page Design

## Overview
This document outlines the technical approach to creating a scrolly story page for our blog, which is built using Jekyll. The content for the page will initially be sourced from `storyboard.md` for internal use during development. The final content will be created in separate files (e.g., JavaScript, Markdown, and CSS) once the structure and functionality are finalized. The implementation will involve HTML, CSS, and JavaScript to achieve the desired interactive storytelling experience.

---

## 1. Content Integration
### Steps:
1. **Markdown Parsing**: Use Jekyll's built-in Markdown parser to convert `storyboard.md` into HTML for development purposes.
2. **Front Matter**: Add necessary front matter to `storyboard.md` to ensure it is recognized as a Jekyll page.
3. **Template**: Create a custom layout in `_layouts` (e.g., `scrolly-story.html`) to structure the page.

---

## 2. HTML Structure
### Key Elements:
- **Sections**: Divide the content into scrollable sections using `<section>` tags.
- **Fixed Elements**: Add a fixed container for persistent elements like titles, navigation, or visual aids.
- **Data Attributes**: Use `data-*` attributes to associate content with animations or transitions.
- **Trigger Points**: Define trigger points for animations or events using `data-trigger` attributes.

### Example:
```html
<div class="scrolly-container">
    <section data-step="1" data-trigger="fade-in">
        <h2>Introduction</h2>
        <p>Content for the first section...</p>
    </section>
    <section data-step="2" data-trigger="slide-left">
        <h2>Story Part 1</h2>
        <p>Content for the second section...</p>
    </section>
</div>
```

---

## 3. CSS Styling
### Goals:
- **Responsive Design**: Ensure the layout adapts to various screen sizes.
- **Smooth Transitions**: Use CSS animations for fade-ins, slide-ins, etc.
- **Fixed and Scrollable Areas**: Style fixed elements and scrollable sections distinctly.

### Example:
```css
.scrolly-container {
    position: relative;
    width: 100%;
    overflow-x: hidden;
}

section {
    min-height: 100vh;
    padding: 2rem;
    transition: opacity 0.5s ease-in-out, transform 0.5s ease-in-out;
}

section[data-trigger="fade-in"] {
    opacity: 0;
}

section[data-trigger="fade-in"][data-active="true"] {
    opacity: 1;
}

section[data-trigger="slide-left"] {
    transform: translateX(100%);
}

section[data-trigger="slide-left"][data-active="true"] {
    transform: translateX(0);
}
```

---

## 4. JavaScript Interactivity
### Goals:
- **Scroll Detection**: Use JavaScript to detect the user's scroll position.
- **Dynamic Updates**: Highlight the active section and trigger animations.
- **Complex Triggers**: Handle complex triggers such as chaining animations or executing custom JavaScript functions.
- **Performance Optimization**: Use `requestAnimationFrame` for smooth scrolling effects.

### Example:
```javascript
document.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const isVisible = rect.top >= 0 && rect.top < window.innerHeight;
        section.dataset.active = isVisible ? 'true' : 'false';

        // Handle triggers
        if (isVisible) {
            const trigger = section.dataset.trigger;
            if (trigger === 'fade-in') {
                section.style.opacity = 1;
            } else if (trigger === 'slide-left') {
                section.style.transform = 'translateX(0)';
            } else if (trigger === 'custom') {
                customTriggerHandler(section);
            }
        }
    });
});

function customTriggerHandler(section) {
    // Example of a complex trigger
    console.log(`Custom trigger activated for section: ${section.dataset.step}`);
    // Add custom logic here
}
```

---

## 5. Jekyll Integration
### Steps:
1. **Custom Layout**: Add the `scrolly-story.html` layout to `_layouts`.
2. **Include Storyboard Content**: Use Liquid tags to include the parsed content of `storyboard.md` in the layout for development purposes.
     ```liquid
     ---
     layout: scrolly-story
     ---
     {% include_relative storyboard.md %}
     ```
3. **Assets**: Place CSS and JavaScript files in the `assets` folder and link them in the layout.

---

## 6. Testing and Optimization
### Steps:
1. **Cross-Browser Testing**: Ensure compatibility with major browsers.
2. **Performance**: Optimize images and animations for smooth scrolling.
3. **Accessibility**: Add ARIA roles and ensure keyboard navigation support.

---

## 7. Deployment
- Commit the changes to the repository.
- Test the page on the live site to ensure everything works as expected.

---

This approach will help us create an engaging and interactive scrolly story page while maintaining compatibility with our Jekyll-based blog. The storyboard will serve as a development reference, and the final content will be built in separate files for production.