import { englishContent, readHome, sidebar } from './site.mjs';
import ui from './en.mjs';

export { ui };
export const selectContent = englishContent;
export const loadHome = () => readHome(selectContent());
export const guideSidebar = () => sidebar(selectContent(), ui.groups);
