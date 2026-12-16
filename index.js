// Entry point: SDK wiring only. The synthesis lives in src/xtts.js.
import { GladysIntegration, logger } from '@gladysassistant/integration-sdk';
import { normalizeConfig } from './src/config.js';
import { synthesize, testServer } from './src/xtts.js';

const gladys = new GladysIntegration();

// Current configuration (hot-reloaded via onConfigUpdated).
let config = normalizeConfig();

// Gladys asks for a clip (scene "play a notification", voice assistant reply).
// A throw is reported to the user and degrades the reply to text.
gladys.onTtsSynthesize(async (text, language) => {
  logger.info(`onTtsSynthesize <- ${text.length} characters, language ${language ?? 'unknown'}`);
  return synthesize(config, text, language);
});

// "Test the server" button of the Configuration screen.
gladys.onAction('test_server', () => testServer(config));

gladys.onConfigUpdated(async (newConfig) => {
  config = normalizeConfig(newConfig);
  logger.info('onConfigUpdated -> new configuration received');
});

gladys.on('connected', async () => {
  try {
    config = normalizeConfig(await gladys.getConfig());
    await gladys.setConnectionStatus(true);
  } catch (err) {
    logger.error('Post-connection initialization failed', err);
    await gladys
      .setConnectionStatus(false, {
        en: 'Initialization failed, check the integration logs.',
        fr: "L'initialisation a échoué, consultez les logs de l'intégration.",
        de: 'Die Initialisierung ist fehlgeschlagen, prüfen Sie die Logs.',
        es: 'La inicialización falló, revise los registros de la integración.',
      })
      .catch(() => {});
  }
});

gladys.handleShutdown((signal) => {
  logger.info(`Received ${signal} -> graceful shutdown`);
});

logger.info('Starting the Coqui XTTS integration...');
gladys.connect().catch((err) => {
  logger.error('Initial connection failed', err);
  process.exit(1);
});
