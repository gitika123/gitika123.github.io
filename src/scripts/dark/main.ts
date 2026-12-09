import { initUi } from './ui';
import { initGraph } from './graph';
import { initAsk } from './ask';

const run = () => {
  initUi();
  initGraph();
  initAsk();
};
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
else run();
