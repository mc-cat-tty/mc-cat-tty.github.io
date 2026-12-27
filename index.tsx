import React from 'react';
import App from './App';
import { SITE_PATHS } from './routes';
import { mountApp } from './mountApp';
import { redirectLegacyHash } from './redirectLegacyHash';

redirectLegacyHash(SITE_PATHS.home, Object.values(SITE_PATHS));
mountApp(<App />);
