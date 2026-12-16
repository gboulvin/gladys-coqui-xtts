# Coqui XTTS

Local text-to-speech with voice cloning, running on your own GPU.

## Installation

1. Run a Coqui XTTS server on your network, for example [xtts-api-server](https://github.com/daswer123/xtts-api-server) (a GPU is recommended). Put the sample of the voice to clone in its speakers folder.
2. In Gladys, open **Integrations**, then the external integrations store, search for **Coqui XTTS** and click **Install**.

## Configuration

Open the **Configuration** tab and fill in the **Server URL** (e.g. `http://192.168.1.20:8020`), the **Voice** (name of the cloned voice) and a **Fallback language**. Use the **Test the XTTS server** button to check the connection and the voice.

## Usage

In the **Voice** card of the Artificial Intelligence page of Gladys, select this integration. Gladys then speaks through it: the _play a notification_ scene action and the voice assistant replies. Everything stays on your network. Texts are limited to 2,000 characters and the clip to 5 MB.

This integration has no devices, scene triggers or dashboard widgets: it only provides the voice.

## Help

A question or a problem? Ask on the [Gladys community forum](https://community.gladysassistant.com) or open an issue on the [GitHub repository](https://github.com/gboulvin/gladys-coqui-xtts/issues).
