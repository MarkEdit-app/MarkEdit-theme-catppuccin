import { defineConfig } from 'vite';
import { defaultViteConfig } from 'markedit-vite';

const config = defaultViteConfig({ copyDistFile: false });
config.build = { ...config.build, emptyOutDir: false };

export default defineConfig(config);
