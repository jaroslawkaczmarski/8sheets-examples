import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';

// No zone.js: the app runs zoneless. <eight-sheet> also works with zone.js.
bootstrapApplication(App).catch((err) => console.error(err));
