import { defineConfig } from 'eslint/config';
import globals from 'globals';
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

