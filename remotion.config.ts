/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import { Config } from "@remotion/cli/config";

Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
// No pisar archivos ya exportados (protege las versiones aprobadas).
// Para re-exportar un borrador a propósito, agregar --overwrite al comando.
Config.setOverwriteOutput(false);
Config.setDefaultPremountInSeconds(2);
