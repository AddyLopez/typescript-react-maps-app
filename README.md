# TypeScript React Maps Application

View Project: [https://typescript-react-map-app.netlify.app/](https://typescript-react-map-app.netlify.app/)

## Description

A single-page application (SPA) with a map and search capabilities built in React (using Vite) with TypeScript, Leaflet, React Leaflet, Tailwind CSS, and the Nominatim Open Street Map API. The user can search for a city, which will generate a list of locations from the OSM API. The user can then click "Go" to trigger a "fly to" anination on the map that centers and marks the selected location.

## Technical Details

The emphasis of this project was on practicing how to integrate TypeScript with React. In addition to techniques of standard fluency in React (JSX, callbacks, click events, hooks, state, mapping over data, passing props, conditional rendering, etc.), my code employs such techniques as:

- defining type interfaces for efficient re-use across the application,
- generic type annotation to resolve failed type inference when configuring state with the useState React hook or a reference with the useRef React hook,
- defining type interfaces for props passed into React components
- form submission with TypeScript
- using well-specified type assertion to prevent type "any" when fetching and returning data
- intelligent configuration and use of TypeScript to flag errors and specify strict expectations for how my code should behave
- design of project structure for logical integration of TypeScript and React

## Project Preview

![TypeScript React Maps Application preview](./src/assets/map-project-preview.avif)

### Course Attribution

This learning project was instructed by Stephen Grider in his course [Modern React with Redux](https://www.udemy.com/course/react-redux/?couponCode=KEEPLEARNING).
